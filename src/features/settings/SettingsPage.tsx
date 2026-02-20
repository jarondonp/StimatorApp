import React, { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import type { EstimationSettings } from '../../types';
import { Save, AlertCircle } from 'lucide-react';

const DEFAULT_SETTINGS: EstimationSettings = {
    id: 'global',
    projectId: 'GLOBAL',
    pdr_fp: 8, // 8 hours per FP (Reference Baseline)
    pdr_cfp: 6, // 6 hours per CFP
    hourlyRate: 50,
    currency: 'USD',
    risk_p80_multiplier: 1.25,
    asvs_level_target: 'L2',
    createdAt: new Date().toISOString()
};

export const SettingsPage: React.FC = () => {
    const [settings, setSettings] = useState<EstimationSettings>(DEFAULT_SETTINGS);
    const [saved, setSaved] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: typeSafely(name, value)
        }));
        setSaved(false);
    };

    const typeSafely = (name: string, value: string) => {
        if (['pdr_fp', 'pdr_cfp', 'hourlyRate', 'risk_p80_multiplier'].includes(name)) {
            return parseFloat(value) || 0;
        }
        return value;
    };

    const handleSave = () => {
        // TODO: Save to backend
        console.log('Saving settings:', settings);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div>
                <h2 className="text-h2">Methodology Configuration</h2>
                <p className="text-muted">Calibrate your estimation factory parameters (ISBSG / Internal History).</p>
            </div>

            <Card className="p-6">
                <div className="flex items-center gap-3 mb-6 p-4 bg-blue-50 text-blue-800 rounded-lg border border-blue-100">
                    <AlertCircle size={24} />
                    <div className="text-sm">
                        <strong>Calibration Notice:</strong> These values serve as the baseline for all new estimations.
                        Changes here will not affect locked/baselined estimates.
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Productivity Section */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg border-b pb-2">Productivity Rates (PDR)</h3>
                        <Input
                            label="Hours per Function Point (IFPUG)"
                            name="pdr_fp"
                            type="number"
                            step="0.1"
                            value={settings.pdr_fp}
                            onChange={handleChange}
                            placeholder="e.g. 8.0"
                        />
                        <Input
                            label="Hours per COSMIC FP"
                            name="pdr_cfp"
                            type="number"
                            step="0.1"
                            value={settings.pdr_cfp}
                            onChange={handleChange}
                            placeholder="e.g. 6.0"
                        />
                        <p className="text-xs text-gray-500">
                            * Based on development phase only. Implementation & Testing phases usually add ~40%.
                        </p>
                    </div>

                    {/* Financials & Risk */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg border-b pb-2">Financials & Risk</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Hourly Rate"
                                name="hourlyRate"
                                type="number"
                                value={settings.hourlyRate}
                                onChange={handleChange}
                            />
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-medium text-gray-700">Currency</label>
                                <select
                                    name="currency"
                                    value={settings.currency}
                                    onChange={handleChange}
                                    className="px-3 py-2 border rounded-md"
                                >
                                    <option value="USD">USD ($)</option>
                                    <option value="COP">COP ($)</option>
                                    <option value="EUR">EUR (€)</option>
                                </select>
                            </div>
                        </div>
                        <Input
                            label="P80 Risk Multiplier"
                            name="risk_p80_multiplier"
                            type="number"
                            step="0.05"
                            value={settings.risk_p80_multiplier}
                            onChange={handleChange}
                        />
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-medium text-gray-700">Target Security Level (OWASP ASVS)</label>
                            <select
                                name="asvs_level_target"
                                value={settings.asvs_level_target}
                                onChange={handleChange}
                                className="px-3 py-2 border rounded-md"
                            >
                                <option value="L1">Level 1 (Basic)</option>
                                <option value="L2">Level 2 (Standard)</option>
                                <option value="L3">Level 3 (Critical)</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex justify-end">
                    <Button onClick={handleSave} disabled={saved}>
                        <Save size={18} className="mr-2" />
                        {saved ? 'Saved!' : 'Save Configuration'}
                    </Button>
                </div>
            </Card>
        </div>
    );
};

export default SettingsPage;
