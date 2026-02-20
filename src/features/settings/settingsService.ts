import type { EstimationSettings } from '../../types';

const DEFAULT_SETTINGS: EstimationSettings = {
    id: 'global',
    projectId: 'GLOBAL',
    pdr_fp: 4, // 4 hours per FP (High Efficiency / Dev Only)
    pdr_cfp: 3, // 3 hours per CFP (High Efficiency)
    hourlyRate: 50,
    currency: 'USD',
    risk_p80_multiplier: 1.25,
    asvs_level_target: 'L2',
    createdAt: new Date().toISOString()
};

// Simple in-memory/localStorage store for MVP
export const settingsService = {
    getSettings: async (): Promise<EstimationSettings> => {
        const stored = localStorage.getItem('stimator_settings');
        return stored ? JSON.parse(stored) : DEFAULT_SETTINGS;
    },

    saveSettings: async (settings: EstimationSettings): Promise<void> => {
        localStorage.setItem('stimator_settings', JSON.stringify(settings));
        return Promise.resolve();
    }
};
