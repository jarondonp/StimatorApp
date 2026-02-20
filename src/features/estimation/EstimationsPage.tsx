import React, { useEffect, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { estimationService } from './estimationService';
import type { Project } from '../../types';
import { Plus, Folder, Calendar, Edit2, Trash2, Check, X } from 'lucide-react';
import styles from './EstimationsPage.module.css';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

export const EstimationsPage: React.FC = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    // Editing state
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editValues, setEditValues] = useState<Partial<Project>>({});

    const fetchProjects = async () => {
        setLoading(true);
        try {
            const data = await estimationService.getProjects();
            setProjects(data);
        } catch (error) {
            console.error('Failed to fetch projects', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const handleNewProject = async () => {
        try {
            const defaultName = t.estimations.newProject || 'New Project';
            const newProject = await estimationService.createProject({
                client: 'Sin Cliente',
                name: defaultName,
                code: `PROJ-${Math.floor(Math.random() * 10000)}`,
                description: 'Descripción del proyecto...'
            });
            navigate(`/estimations/${newProject.id}/edit`);
        } catch (error) {
            console.error('Failed to create default project', error);
        }
    };

    const handleEditStart = (project: Project) => {
        setEditingId(project.id);
        setEditValues({
            name: project.name,
            code: project.code,
            client: project.client
        });
    };

    const handleEditCancel = () => {
        setEditingId(null);
        setEditValues({});
    };

    const handleEditSave = async (id: string) => {
        try {
            await estimationService.updateProject(id, editValues);
            setEditingId(null);
            fetchProjects();
        } catch (error) {
            console.error('Failed to update project', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('¿Estás seguro de que deseas eliminar esta estimación?')) {
            try {
                await estimationService.deleteProject(id);
                fetchProjects();
            } catch (error) {
                console.error('Failed to delete project', error);
            }
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h2 className="text-h2">{t.estimations.title}</h2>
                    <p className="text-muted">{t.estimations.subtitle}</p>
                </div>
                <Button onClick={handleNewProject}>
                    <Plus size={18} className="mr-2" />
                    {t.estimations.newProject}
                </Button>
            </div>

            {loading ? (
                <div className="flex justify-center p-12">{t.estimations.loading}</div>
            ) : (
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        {t.estimations.table?.code || 'Code'}
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        {t.estimations.table?.name || 'Name'}
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        {t.estimations.table?.client || 'Client'}
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        {t.estimations.table?.updated || 'Last Updated'}
                                    </th>
                                    <th scope="col" className="relative px-6 py-3">
                                        <span className="sr-only">{t.estimations.table?.actions || 'Actions'}</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {projects.map((project) => (
                                    <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-10 w-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mr-3">
                                                    <Folder size={20} />
                                                </div>
                                                {editingId === project.id ? (
                                                    <input
                                                        type="text"
                                                        value={editValues.code}
                                                        onChange={(e) => setEditValues({ ...editValues, code: e.target.value })}
                                                        className="text-sm font-medium text-gray-900 border rounded px-2 py-1 w-24"
                                                    />
                                                ) : (
                                                    <div className="text-sm font-medium text-gray-900 bg-gray-100 px-2 py-1 rounded">
                                                        {project.code}
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {editingId === project.id ? (
                                                <input
                                                    type="text"
                                                    value={editValues.name}
                                                    onChange={(e) => setEditValues({ ...editValues, name: e.target.value })}
                                                    className="text-sm font-medium text-gray-900 border rounded px-2 py-1 w-full mb-1"
                                                />
                                            ) : (
                                                <div className="text-sm font-medium text-gray-900">{project.name}</div>
                                            )}
                                            <div className="text-sm text-gray-500 line-clamp-1">{project.description}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {editingId === project.id ? (
                                                <input
                                                    type="text"
                                                    value={editValues.client}
                                                    onChange={(e) => setEditValues({ ...editValues, client: e.target.value })}
                                                    className="text-sm text-gray-900 border rounded px-2 py-1 w-full"
                                                />
                                            ) : (
                                                <div className="text-sm text-gray-900">{project.client}</div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-500 flex items-center">
                                                <Calendar size={14} className="mr-1" />
                                                {new Date(project.updatedAt).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex items-center justify-end gap-2">
                                                {editingId === project.id ? (
                                                    <>
                                                        <button
                                                            onClick={() => handleEditSave(project.id)}
                                                            className="text-green-600 hover:text-green-900 p-1"
                                                            title="Guardar"
                                                        >
                                                            <Check size={18} />
                                                        </button>
                                                        <button
                                                            onClick={handleEditCancel}
                                                            className="text-gray-600 hover:text-gray-900 p-1"
                                                            title="Cancelar"
                                                        >
                                                            <X size={18} />
                                                        </button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <button
                                                            onClick={() => handleEditStart(project)}
                                                            className="text-blue-600 hover:text-blue-900 p-1"
                                                            title="Editar detalles"
                                                        >
                                                            <Edit2 size={18} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(project.id)}
                                                            className="text-red-500 hover:text-red-700 p-1"
                                                            title={t.estimations.table?.delete || 'Eliminar'}
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                        <div className="w-px h-4 bg-gray-200 mx-1" />
                                                        <Button variant="outline" size="sm" onClick={() => navigate(`/estimations/${project.id}/edit`)}>
                                                            {t.estimations.estimateBtn}
                                                        </Button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {projects.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                            No projects found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EstimationsPage;

