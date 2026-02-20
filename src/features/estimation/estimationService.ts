import type { Project, EstimateLine } from '../../types';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../../config/firebase';
import { collection, getDocs, doc, setDoc, getDoc, writeBatch } from 'firebase/firestore';

// Mock data
const MOCK_PROJECTS: Project[] = [
    {
        id: '1',
        client: 'Acme Corp',
        name: 'E-commerce Redesign',
        code: 'ACM-001',
        description: 'Frontend rewrite of the main store.',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        id: '2',
        client: 'Globex',
        name: 'Internal HR System',
        code: 'GLB-HR',
        description: 'Employee management portal.',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    }
];

const PROJECTS_COLLECTION = 'projects';
const LINES_COLLECTION = 'estimateLines';
const PROJECTS_KEY = 'stimator_projects';
const LINES_KEY_PREFIX = 'stimator_lines_';

export const estimationService = {
    getProjects: async (): Promise<Project[]> => {
        try {
            const colRef = collection(db, PROJECTS_COLLECTION);
            const snapshot = await getDocs(colRef);

            if (snapshot.empty) {
                const stored = localStorage.getItem(PROJECTS_KEY);
                const projectsToSave: Project[] = stored ? JSON.parse(stored) : [...MOCK_PROJECTS];

                const batch = writeBatch(db);
                projectsToSave.forEach(project => {
                    const docRef = doc(db, PROJECTS_COLLECTION, project.id);
                    batch.set(docRef, project);
                });
                await batch.commit();
                return projectsToSave;
            }

            const projects: Project[] = [];
            snapshot.forEach(docSnap => {
                projects.push(docSnap.data() as Project);
            });
            return projects;
        } catch (error) {
            console.error("Firebase getProjects failed, falling back to local storage:", error);
            const stored = localStorage.getItem(PROJECTS_KEY);
            return stored ? JSON.parse(stored) : [...MOCK_PROJECTS];
        }
    },

    getProject: async (id: string): Promise<Project | undefined> => {
        try {
            const docRef = doc(db, PROJECTS_COLLECTION, id);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                return docSnap.data() as Project;
            }
            return undefined;
        } catch (error) {
            console.error("Firebase getProject failed, falling back to local storage.", error);
            const projects = await estimationService.getProjects();
            return projects.find((p: Project) => p.id === id);
        }
    },

    createProject: async (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Promise<Project> => {
        const newProject: Project = {
            ...project,
            id: uuidv4(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        try {
            const docRef = doc(db, PROJECTS_COLLECTION, newProject.id);
            await setDoc(docRef, newProject);
        } catch (error) {
            console.error("Firebase createProject failed, using local storage:", error);
        }

        // Always sync locally as fallback
        const stored = localStorage.getItem(PROJECTS_KEY);
        const projects = stored ? JSON.parse(stored) : [...MOCK_PROJECTS];
        projects.push(newProject);
        localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));

        return newProject;
    },

    updateProject: async (id: string, updates: Partial<Project>): Promise<Project> => {
        let existingProject: Project | undefined;
        try {
            const docRef = doc(db, PROJECTS_COLLECTION, id);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                existingProject = docSnap.data() as Project;
                const updatedProject = { ...existingProject, ...updates, updatedAt: new Date().toISOString() };
                await setDoc(docRef, updatedProject);
            }
        } catch (error) {
            console.error("Firebase updateProject failed, using local storage:", error);
        }

        // Sync locally as fallback
        const stored = localStorage.getItem(PROJECTS_KEY);
        const projects: Project[] = stored ? JSON.parse(stored) : [...MOCK_PROJECTS];
        const index = projects.findIndex((p: Project) => p.id === id);

        if (index === -1 && !existingProject) {
            throw new Error('Project not found');
        }

        const baseProject = index !== -1 ? projects[index] : existingProject!;
        const updatedProject = { ...baseProject, ...updates, updatedAt: new Date().toISOString() };

        if (index !== -1) {
            projects[index] = updatedProject;
            localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
        }

        return updatedProject;
    },

    getLines: async (projectId: string): Promise<EstimateLine[] | null> => {
        try {
            const docRef = doc(db, LINES_COLLECTION, projectId);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                const data = docSnap.data();
                return data.lines as EstimateLine[];
            }

            // Migration
            const stored = localStorage.getItem(LINES_KEY_PREFIX + projectId);
            if (stored) {
                const lines = JSON.parse(stored);
                await setDoc(docRef, { lines });
                return lines;
            }

            return null;
        } catch (error) {
            console.error("Firebase getLines failed, falling back to local storage:", error);
            const stored = localStorage.getItem(LINES_KEY_PREFIX + projectId);
            if (stored) return JSON.parse(stored);
            return null;
        }
    },

    saveLines: async (projectId: string, lines: EstimateLine[]): Promise<void> => {
        try {
            const docRef = doc(db, LINES_COLLECTION, projectId);
            await setDoc(docRef, { lines });
        } catch (error) {
            console.error("Firebase saveLines failed, using local storage:", error);
        }

        // Local fallback
        localStorage.setItem(LINES_KEY_PREFIX + projectId, JSON.stringify(lines));
    },

    deleteProject: async (projectId: string): Promise<void> => {
        try {
            // Delete project document
            const projRef = doc(db, PROJECTS_COLLECTION, projectId);
            const batch = writeBatch(db);
            batch.delete(projRef);

            // Delete associated lines document
            const linesRef = doc(db, LINES_COLLECTION, projectId);
            batch.delete(linesRef);

            await batch.commit();
        } catch (error) {
            console.error("Firebase deleteProject failed, using local storage:", error);
        }

        // Sync locally
        const stored = localStorage.getItem(PROJECTS_KEY);
        if (stored) {
            const projects: Project[] = JSON.parse(stored);
            const updated = projects.filter(p => p.id !== projectId);
            localStorage.setItem(PROJECTS_KEY, JSON.stringify(updated));
        }
        localStorage.removeItem(LINES_KEY_PREFIX + projectId);
    }
};
