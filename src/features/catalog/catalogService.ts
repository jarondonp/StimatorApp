import type { CatalogItem } from '../../types';
import { db } from '../../config/firebase';
import { collection, getDocs, doc, setDoc, deleteDoc, writeBatch } from 'firebase/firestore';

// Standard EPM Catalog based on Proposal
export const MOCK_CATALOG: CatalogItem[] = [
    // --- UI ---
    { id: 'ui-1', category: 'UI', itemType: 'Simple CRUD Screen', baseSize: 4, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Low' },
    { id: 'ui-2', category: 'UI', itemType: 'Complex Form (Wizard)', baseSize: 8, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'High' },
    { id: 'ui-3', category: 'UI', itemType: 'Search & Results Grid', baseSize: 5, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Medium' },
    { id: 'ui-4', category: 'UI', itemType: 'Dashboard / KPI View', baseSize: 7, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'High' },
    { id: 'ui-5', category: 'UI', itemType: 'Modal / Dialog', baseSize: 3, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Low' },
    { id: 'ui-6', category: 'UI', itemType: 'Report View', baseSize: 6, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Medium' },

    // --- Backend (.NET/Java) ---
    { id: 'api-1', category: 'API', itemType: '.NET DLL (New Library)', baseSize: 12, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'High' },
    { id: 'api-2', category: 'API', itemType: 'CRUD API Endpoint', baseSize: 4, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Low' },
    { id: 'api-3', category: 'API', itemType: 'Business Logic Service', baseSize: 8, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'High' },
    { id: 'api-4', category: 'API', itemType: 'BFF (Backend for Frontend)', baseSize: 5, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Medium' },
    { id: 'api-5', category: 'API', itemType: 'Batch Job (Process)', baseSize: 10, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'High' },
    { id: 'api-6', category: 'API', itemType: 'File Parser / Generator', baseSize: 6, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Medium' },

    // --- Database (EPM Objects) ---
    { id: 'db-1', category: 'DB', itemType: 'New Table (Create)', baseSize: 4, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Medium' },
    { id: 'db-2', category: 'DB', itemType: 'Table Modification (Alter)', baseSize: 2, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Low' },
    { id: 'db-3', category: 'DB', itemType: 'Complex View', baseSize: 4, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Medium' },
    { id: 'db-4', category: 'DB', itemType: 'Materialized View', baseSize: 6, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'High' },
    { id: 'db-5', category: 'DB', itemType: 'Stored Procedure (Standard)', baseSize: 5, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Medium' },
    { id: 'db-6', category: 'DB', itemType: 'Database Package (PL/SQL)', baseSize: 12, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'High' },
    { id: 'db-7', category: 'DB', itemType: 'Trigger', baseSize: 3, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Low' },
    { id: 'db-8', category: 'DB', itemType: 'Database Function', baseSize: 4, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Medium' },
    { id: 'db-9', category: 'DB', itemType: 'Data Load Script (ETL)', baseSize: 6, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Medium' },
    { id: 'db-10', category: 'DB', itemType: 'Corrective Script (Data Fix)', baseSize: 4, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Medium' }, // mapped 4h -> ~4FP logic or special

    // --- Integrations ---
    { id: 'int-1', category: 'Integration', itemType: 'REST Consumer', baseSize: 4, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Medium' },
    { id: 'int-2', category: 'Integration', itemType: 'SOAP Consumer (Legacy)', baseSize: 6, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'High' },
    { id: 'int-3', category: 'Integration', itemType: 'Message Producer/Consumer', baseSize: 5, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Medium' },
    { id: 'int-4', category: 'Integration', itemType: 'SFTP Transfer', baseSize: 4, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Medium' },

    // --- EPM Process (Fixed Effort - Mapped to small FP for calculation or special logic) ---
    // Assuming 1 FP ~ 8 Hours for standard PDR, simple items mapped to 0.125 FP? 
    // Easier to handle as separate sizingMethod or just mapped FP for simplicity.
    // Let's use 0.2 FP (~1.6h) or specialized logic for Fixed items later.
    // PROPOSAL: Map 1 Hour items to 0.125 FP (if PDR=8) or handle as 'Fixed Hours'. 
    // For now, I will create them with 'FP' but we might need a 'Hours' sizing method. Let's stick to FP for uniformity and assume ~0.2 FP per hour.
    { id: 'proc-1', category: 'Process', itemType: 'Remedy Documentation', baseSize: 1, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Low' },
    { id: 'proc-2', category: 'Process', itemType: 'PR & Deploy (DEV)', baseSize: 1, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Low' },
    { id: 'proc-3', category: 'Process', itemType: 'PR & Release (QA)', baseSize: 1, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Low' },
    { id: 'proc-4', category: 'Process', itemType: 'PR & Release (PROD)', baseSize: 1, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Low' },

    // --- DevOps ---
    { id: 'devops-1', category: 'DevOps', itemType: 'CI/CD Pipeline Setup', baseSize: 1.5, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'High' }, // ~12h
    { id: 'devops-2', category: 'DevOps', itemType: 'IaC Scripting', baseSize: 1, sizingMethod: 'FP', complexityDrivers: [], complexityLevel: 'Medium' }, // ~8h
];

const COLLECTION_NAME = 'catalogItems';
const STORAGE_KEY = 'stimator_catalog';

export const catalogService = {
    getItems: async (): Promise<CatalogItem[]> => {
        try {
            const colRef = collection(db, COLLECTION_NAME);
            const snapshot = await getDocs(colRef);

            if (snapshot.empty) {
                // Migration: check if we have localStorage data to migrate
                const stored = localStorage.getItem(STORAGE_KEY);
                const itemsToSave: CatalogItem[] = stored ? JSON.parse(stored) : [...MOCK_CATALOG];

                const batch = writeBatch(db);
                itemsToSave.forEach(item => {
                    const docRef = doc(db, COLLECTION_NAME, item.id);
                    batch.set(docRef, item);
                });
                await batch.commit();
                return itemsToSave;
            }

            const items: CatalogItem[] = [];
            snapshot.forEach(docSnap => {
                items.push(docSnap.data() as CatalogItem);
            });
            return items;
        } catch (error) {
            console.error("Firebase fetch failed, falling back to local storage:", error);
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : [...MOCK_CATALOG];
        }
    },

    saveItem: async (item: CatalogItem): Promise<CatalogItem> => {
        try {
            const docRef = doc(db, COLLECTION_NAME, item.id);
            await setDoc(docRef, item);

            // Also keep local storage updated just in case syncing issues happen
            const stored = localStorage.getItem(STORAGE_KEY);
            let items: CatalogItem[] = stored ? JSON.parse(stored) : [];
            const index = items.findIndex(i => i.id === item.id);
            if (index >= 0) items[index] = item;
            else items.push(item);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

        } catch (error) {
            console.error("Firebase save failed:", error);
        }
        return item;
    },

    deleteItem: async (id: string): Promise<void> => {
        try {
            const docRef = doc(db, COLLECTION_NAME, id);
            await deleteDoc(docRef);

            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const items: CatalogItem[] = JSON.parse(stored);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(items.filter(i => i.id !== id)));
            }
        } catch (error) {
            console.error("Firebase delete failed:", error);
        }
    },

    // Helper to get matching items
    getItemsByCategory: async (category: string) => {
        const items = await catalogService.getItems();
        return items.filter(i => i.category === category);
    }
};
