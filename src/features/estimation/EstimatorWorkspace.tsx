import React, { useState, useEffect } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { settingsService } from '../settings/settingsService';
import { catalogService } from '../catalog/catalogService';
import { estimationService } from './estimationService';
import type { EstimateLine, EstimationSettings, CatalogItem, ActionType, SeniorityLevel, Project, ProjectPhase } from '../../types';
import { Plus, Trash2, FileText, X, Check } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { useLanguage } from '../../contexts/LanguageContext';

export const EstimatorWorkspace: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { t } = useLanguage();
    const [project, setProject] = useState<Project | null>(null);
    const [settings, setSettings] = useState<EstimationSettings | null>(null);
    const [catalog, setCatalog] = useState<CatalogItem[]>([]);
    const [lines, setLines] = useState<EstimateLine[]>([]);
    const [totalP50, setTotalP50] = useState(0);
    const [totalP80, setTotalP80] = useState(0);
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);
    const [isCopied, setIsCopied] = useState(false);

    const generateReportText = () => {
        if (!project || !settings) return '';

        let text = `=======================================\n`;
        text += `REPORTE DE SUSTENTACIÓN DE ESTIMACIÓN\n`;
        text += `=======================================\n\n`;

        text += `PROYECTO: ${project.name} ${project.code ? `(${project.code})` : ''}\n`;
        if (project.description) {
            text += `ALCANCE: ${project.description}\n`;
        }
        text += `\n--- RESUMEN EJECUTIVO ---\n`;
        text += `Esfuerzo P50: ${totalP50.toFixed(1)} Horas\n`;
        text += `Esfuerzo P80: ${totalP80.toFixed(1)} Horas\n\n`;

        text += `--- DISTRIBUCIÓN POR FASES ---\n`;
        (Object.keys(phaseTotals) as ProjectPhase[]).forEach(phase => {
            const hours = phaseTotals[phase];
            if (hours > 0) {
                const pct = totalP50 > 0 ? (hours / totalP50) * 100 : 0;
                text += `- ${phase}: ${hours.toFixed(1)}h (${pct.toFixed(0)}%)\n`;
            }
        });
        text += `\n`;

        text += `=======================================\n`;
        text += `DETALLE DE ESFUERZO Y SUSTENTACIÓN\n`;
        text += `=======================================\n\n`;

        lines.forEach((line, index) => {
            const itemType = catalog.find(c => c.id === line.catalogItemId)?.itemType || 'Item';
            text += `${String(index + 1).padStart(2, '0')}. ${itemType} (x${line.quantity})\n`;
            text += `   Esfuerzo: ${line.hoursMostLikely.toFixed(1)} Horas\n`;
            text += `   Acción: ${line.actionType} | Complejidad: ${line.complexityFactor}x | Seniority: ${line.seniority}\n`;
            text += `   Sustentación:\n`;
            text += `     ${line.justification ? line.justification.replace(/\n/g, '\n     ') : 'Sin justificación registrada.'}\n\n`;
        });

        return text;
    };

    const handleCopy = async () => {
        const text = generateReportText();
        try {
            await navigator.clipboard.writeText(text);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    };

    const handleDownload = () => {
        const text = generateReportText();
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Sustentacion_${project?.code || 'Proyecto'}_${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    // Initial Load
    useEffect(() => {
        const loadData = async () => {
            if (id) {
                const loadedProject = await estimationService.getProject(id);
                setProject(loadedProject || null);
            }
            const loadedSettings = await settingsService.getSettings();
            const loadedCatalog = await catalogService.getItems();
            setSettings(loadedSettings);
            setCatalog(loadedCatalog);

            // Load existing lines or populate defaults
            if (id) {
                const existingLines = await estimationService.getLines(id);
                if (existingLines && existingLines.length > 0) {
                    setLines(existingLines);
                } else {
                    // Populate Default Process Items if starting fresh
                    const defaultProcessIds = ['proc-1', 'proc-2', 'proc-3', 'proc-4'];
                    const defaultItems = loadedCatalog.filter(c => defaultProcessIds.includes(c.id));

                    if (defaultItems.length > 0) {
                        const initialLines: EstimateLine[] = defaultItems.map(item => {
                            const pdr = item.sizingMethod === 'FP' ? loadedSettings.pdr_fp : loadedSettings.pdr_cfp;
                            const isProcess = defaultProcessIds.includes(item.id);
                            const defaultSeniority: SeniorityLevel = 'Senior';
                            const defaultComplexity = isProcess ? 0.8 : 1.0; // Low complexity for process tasks

                            // baseHours = ufp * quantity(1) * complexity * pdr * action(New=1) * seniority(Senior=0.7)
                            const baseHours = item.baseSize * 1.0 * defaultComplexity * pdr * 1.0 * 0.7;

                            let distribution = { Analysis: 0.1, Design: 0.1, Build: 0.4, Test: 0.2, Deploy: 0.2 };
                            if (item.id === 'proc-1') distribution = { Analysis: 1.0, Design: 0, Build: 0, Test: 0, Deploy: 0 }; // Remedy Doc to Analysis
                            if (item.id === 'proc-2') distribution = { Analysis: 0, Design: 0, Build: 1.0, Test: 0, Deploy: 0 }; // DEV Deploy to Build
                            if (item.id === 'proc-3') distribution = { Analysis: 0, Design: 0, Build: 0, Test: 1.0, Deploy: 0 }; // QA Deploy to Test
                            if (item.id === 'proc-4') distribution = { Analysis: 0, Design: 0, Build: 0, Test: 0, Deploy: 1.0 }; // PROD Deploy to Deploy

                            return {
                                id: uuidv4(),
                                estimateId: id,
                                catalogItemId: item.id,
                                description: item.itemType,
                                quantity: 1,
                                sizingMethod: item.sizingMethod,
                                actionType: 'New',
                                seniority: defaultSeniority,
                                ufp: item.baseSize,
                                complexityFactor: defaultComplexity,
                                hoursOptimistic: baseHours * 0.85,
                                hoursMostLikely: baseHours,
                                hoursPessimistic: baseHours * 1.25,
                                phaseDistribution: distribution,
                            };
                        });
                        setLines(initialLines);
                        estimationService.saveLines(id, initialLines);
                    }
                }
            }
        };
        loadData();
    }, [id]);

    // State for Phase Totals
    const [phaseTotals, setPhaseTotals] = useState<Record<ProjectPhase, number>>({
        Analysis: 0,
        Design: 0,
        Build: 0,
        Test: 0,
        Deploy: 0
    });

    // Recalculate Totals
    useEffect(() => {
        if (!settings) return;

        let sumP50 = 0;
        const sumPhases: Record<ProjectPhase, number> = {
            Analysis: 0,
            Design: 0,
            Build: 0,
            Test: 0,
            Deploy: 0
        };

        lines.forEach(line => {
            const mean = (line.hoursOptimistic + 4 * line.hoursMostLikely + line.hoursPessimistic) / 6;
            sumP50 += mean;

            // Distribute effort across phases
            (Object.keys(line.phaseDistribution) as ProjectPhase[]).forEach(phase => {
                sumPhases[phase] += mean * (line.phaseDistribution[phase] || 0);
            });
        });

        setTotalP50(sumP50);
        setTotalP80(sumP50 * (settings.risk_p80_multiplier || 1.2));
        setPhaseTotals(sumPhases);
    }, [lines, settings]);

    const handleProjectUpdate = async (updates: Partial<Project>) => {
        if (!project || !id) return;

        // Optimistic update
        setProject({ ...project, ...updates });

        try {
            await estimationService.updateProject(id, updates);
        } catch (error) {
            console.error('Failed to update project', error);
            // Revert on error could be implemented here
        }
    };

    const getActionFactor = (action: ActionType): number => {
        switch (action) {
            case 'New': return 1.0;
            case 'Modify': return 0.5; // Average impact 50%
            case 'Delete': return 0.15; // Regression testing only
            default: return 1.0;
        }
    };

    const getSeniorityFactor = (level: SeniorityLevel): number => {
        switch (level) {
            case 'Junior': return 1.4; // 40% slower
            case 'Mid-Senior': return 1.0; // Baseline
            case 'Senior': return 0.7; // 30% faster
            default: return 1.0;
        }
    };

    const addLine = () => {
        if (!catalog.length || !settings) return;

        const defaultItem = catalog[0];
        const pdr = defaultItem.sizingMethod === 'FP' ? settings.pdr_fp : settings.pdr_cfp;
        const baseHours = defaultItem.baseSize * pdr;

        const newLine: EstimateLine = {
            id: uuidv4(),
            estimateId: id || 'new',
            catalogItemId: defaultItem.id,
            description: defaultItem.itemType,
            quantity: 1,
            sizingMethod: defaultItem.sizingMethod,
            actionType: 'New',
            seniority: 'Mid-Senior',
            ufp: defaultItem.baseSize,
            complexityFactor: 1.0,
            hoursOptimistic: baseHours * 0.85,
            hoursMostLikely: baseHours,
            hoursPessimistic: baseHours * 1.25,
            phaseDistribution: { Analysis: 0.2, Design: 0.2, Build: 0.4, Test: 0.2, Deploy: 0 },
        };
        const updatedLines = [...lines, newLine];
        setLines(updatedLines);
        if (id) estimationService.saveLines(id, updatedLines);
    };

    const updateLine = (lineId: string, updates: Partial<EstimateLine>) => {
        const updatedLines = lines.map(line => {
            if (line.id !== lineId) return line;

            const updated = { ...line, ...updates };

            // Recalculate hours if key drivers change
            if (updates.catalogItemId || updates.quantity !== undefined || updates.complexityFactor !== undefined || updates.actionType || updates.seniority || updates.ufp !== undefined) {
                const item = catalog.find(c => c.id === updated.catalogItemId);
                if (item && settings) {
                    if (updates.catalogItemId) {
                        updated.description = item.itemType;
                        updated.sizingMethod = item.sizingMethod;
                        updated.ufp = item.baseSize;
                    }

                    const pdr = updated.sizingMethod === 'FP' ? settings.pdr_fp : settings.pdr_cfp;
                    const actionFactor = getActionFactor(updated.actionType);
                    const seniorityFactor = getSeniorityFactor(updated.seniority || 'Mid-Senior');

                    const baseHours = updated.ufp * updated.quantity * updated.complexityFactor * pdr * actionFactor * seniorityFactor;

                    updated.hoursMostLikely = baseHours;
                    updated.hoursOptimistic = baseHours * 0.85;
                    updated.hoursPessimistic = baseHours * 1.25;
                }
            }
            return updated;
        });

        setLines(updatedLines);
        if (id) estimationService.saveLines(id, updatedLines);
    };

    const removeLine = (lineId: string) => {
        const updatedLines = lines.filter(l => l.id !== lineId);
        setLines(updatedLines);
        if (id) estimationService.saveLines(id, updatedLines);
    };

    if (!settings || !project) return <div>{t.workspace.loading}</div>;

    return (
        <div className="flex flex-col h-screen overflow-hidden bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-sm z-10 transition-all">
                <div className="flex-1 mr-6">
                    <input
                        type="text"
                        value={project.name}
                        onChange={(e) => handleProjectUpdate({ name: e.target.value })}
                        className="text-xl font-bold text-gray-900 bg-transparent border-none focus:ring-0 p-0 w-full hover:bg-gray-50 focus:bg-white rounded transition-colors"
                        placeholder="Nombre del Proyecto..."
                    />
                    <div className="flex items-center gap-2 mt-1">
                        <input
                            type="text"
                            value={project.description}
                            onChange={(e) => handleProjectUpdate({ description: e.target.value })}
                            className="text-sm text-gray-500 bg-transparent border-none focus:ring-0 p-0 w-full max-w-md hover:bg-gray-50 focus:bg-white rounded transition-colors"
                            placeholder="Descripción breve..."
                        />
                        <span className="text-gray-300">|</span>
                        <div className="text-xs text-gray-500 flex gap-4">
                            <span>{t.workspace.pdr}: <strong>{settings.pdr_fp}h</strong></span>
                            <span>{t.workspace.risk}: <strong>{settings.risk_p80_multiplier}x</strong></span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-3 shrink-0">
                    <button
                        onClick={() => setIsReportModalOpen(true)}
                        className="flex flex-col items-center justify-center px-4 py-2 bg-slate-50 text-slate-700 rounded-lg hover:bg-slate-100 transition-colors border border-slate-200"
                        title={t.workspace.report?.btnTitle || 'Export Report'}
                    >
                        <FileText size={18} className="mb-1 text-slate-500" />
                        <span className="text-[10px] font-semibold uppercase tracking-wider">{t.workspace.report?.btnTitle || 'Report'}</span>
                    </button>
                    <div className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm border border-blue-100 flex flex-col justify-center">
                        <span className="block text-[10px] uppercase tracking-wide text-blue-500 font-semibold">{t.workspace.p50}</span>
                        <span className="font-bold text-lg leading-tight">{totalP50.toFixed(1)} <span className="text-sm font-normal">h</span></span>
                    </div>
                    <div className="px-4 py-2 bg-amber-50 text-amber-700 rounded-lg text-sm border border-amber-100 flex flex-col justify-center">
                        <span className="block text-[10px] uppercase tracking-wide text-amber-500 font-semibold">{t.workspace.p80}</span>
                        <span className="font-bold text-lg leading-tight">{totalP80.toFixed(1)} <span className="text-sm font-normal">h</span></span>
                    </div>
                </div>
            </header>

            {/* Phase Distribution Breakdown */}
            <div className="bg-white border-b px-6 py-2 flex items-center justify-between text-sm shadow-[0_1px_3px_rgba(0,0,0,0.02)] z-0">
                <span className="font-semibold text-gray-700 mr-4 whitespace-nowrap">{t.workspace.phases?.title || 'Distribución de Esfuerzo (P50)'}:</span>
                <div className="flex-1 flex gap-2">
                    {(Object.keys(phaseTotals) as ProjectPhase[]).map((phase) => {
                        const hours = phaseTotals[phase];
                        const percentage = totalP50 > 0 ? (hours / totalP50) * 100 : 0;

                        // Map phase to translated label and color
                        let label: string = phase;
                        let colorClass = 'bg-gray-100/50 text-gray-600 border-gray-200';

                        switch (phase) {
                            case 'Analysis':
                                label = t.workspace.phases?.analysis || 'Análisis';
                                colorClass = 'bg-indigo-50/50 text-indigo-700 border-indigo-200';
                                break;
                            case 'Design':
                                label = t.workspace.phases?.design || 'Diseño';
                                colorClass = 'bg-purple-50/50 text-purple-700 border-purple-200';
                                break;
                            case 'Build':
                                label = t.workspace.phases?.build || 'Desarrollo';
                                colorClass = 'bg-blue-50/50 text-blue-700 border-blue-200';
                                break;
                            case 'Test':
                                label = t.workspace.phases?.test || 'Pruebas QA';
                                colorClass = 'bg-green-50/50 text-green-700 border-green-200';
                                break;
                            case 'Deploy':
                                label = t.workspace.phases?.deploy || 'Despliegues';
                                colorClass = 'bg-orange-50/50 text-orange-700 border-orange-200';
                                break;
                        }

                        return (
                            <div key={phase} className={`flex-1 flex flex-col items-center justify-center p-2 rounded-md border ${colorClass}`}>
                                <span className="text-xs uppercase tracking-wider opacity-80 mb-0.5">{label}</span>
                                <div className="flex items-baseline gap-1.5 font-medium">
                                    <span className="text-sm">{hours.toFixed(1)}h</span>
                                    <span className="text-xs opacity-70">({percentage.toFixed(0)}%)</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Grid Area */}
            <div className="flex-1 overflow-auto p-6">
                <Card className="min-w-[1200px] overflow-visible">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-100 text-gray-600 font-medium uppercase text-xs">
                            <tr>
                                <th className="p-3 w-12 text-center">#</th>
                                <th className="p-3 w-1/4">{t.workspace.table.item}</th>
                                <th className="p-3 w-28 text-center">{t.workspace.table.action}</th>
                                <th className="p-3 w-28 text-center">{t.workspace.table.seniority}</th>
                                <th className="p-3 w-20 text-center">{t.workspace.table.qty}</th>
                                <th className="p-3 w-28">{t.workspace.table.complexity}</th>
                                <th className="p-3 w-20 text-center">{t.workspace.table.size}</th>
                                <th className="p-3 bg-blue-50 w-24 text-center text-blue-700">{t.workspace.table.optimistic}</th>
                                <th className="p-3 bg-blue-50 w-24 text-center text-blue-900 font-bold">{t.workspace.table.probable}</th>
                                <th className="p-3 bg-blue-50 w-24 text-center text-blue-700">{t.workspace.table.pessimistic}</th>
                                <th className="p-3 w-12"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {lines.map((line, index) => (
                                <React.Fragment key={line.id}>
                                    <tr className="hover:bg-gray-50 transition-colors group">
                                        <td className="p-3 text-center text-gray-400">{index + 1}</td>
                                        <td className="p-3">
                                            <select
                                                className="w-full bg-transparent border-none focus:ring-0 font-medium text-gray-900 p-0 text-sm"
                                                value={line.catalogItemId}
                                                onChange={(e) => updateLine(line.id, { catalogItemId: e.target.value })}
                                            >
                                                {catalog.map(item => (
                                                    <option key={item.id} value={item.id}>
                                                        [{item.category}] {item.itemType}
                                                    </option>
                                                ))}
                                            </select>
                                            <div className="text-xs text-gray-400 mt-0.5 ml-1">
                                                {line.sizingMethod} | Base: {catalog.find(c => c.id === line.catalogItemId)?.baseSize}
                                            </div>
                                        </td>
                                        <td className="p-3">
                                            <select
                                                className={`w-full text-xs border rounded h-8 px-2 font-medium 
                                                    ${line.actionType === 'New' ? 'text-green-700 bg-green-50 border-green-200' :
                                                        line.actionType === 'Modify' ? 'text-blue-700 bg-blue-50 border-blue-200' :
                                                            'text-red-700 bg-red-50 border-red-200'}`}
                                                value={line.actionType}
                                                onChange={(e) => updateLine(line.id, { actionType: e.target.value as ActionType })}
                                            >
                                                <option value="New">{t.workspace.actions.new}</option>
                                                <option value="Modify">{t.workspace.actions.modify}</option>
                                                <option value="Delete">{t.workspace.actions.delete}</option>
                                            </select>
                                        </td>
                                        <td className="p-3">
                                            <select
                                                className="w-full text-xs border-gray-200 rounded h-8"
                                                value={line.seniority || 'Mid-Senior'}
                                                onChange={(e) => updateLine(line.id, { seniority: e.target.value as SeniorityLevel })}
                                            >
                                                <option value="Junior">{t.workspace.seniority.junior}</option>
                                                <option value="Mid-Senior">{t.workspace.seniority.mid}</option>
                                                <option value="Senior">{t.workspace.seniority.senior}</option>
                                            </select>
                                        </td>
                                        <td className="p-3">
                                            <Input
                                                type="number"
                                                min="1"
                                                value={line.quantity}
                                                onChange={(e) => updateLine(line.id, { quantity: parseInt(e.target.value) || 0 })}
                                                className="w-full text-center h-8"
                                            />
                                        </td>
                                        <td className="p-3">
                                            <select
                                                className="w-full text-xs border-gray-200 rounded h-8"
                                                value={line.complexityFactor}
                                                onChange={(e) => updateLine(line.id, { complexityFactor: parseFloat(e.target.value) })}
                                            >
                                                <option value={0.8}>{t.workspace.complexity.low}</option>
                                                <option value={1.0}>{t.workspace.complexity.medium}</option>
                                                <option value={1.5}>{t.workspace.complexity.high}</option>
                                                <option value={2.0}>{t.workspace.complexity.veryHigh}</option>
                                            </select>
                                        </td>
                                        <td className="p-3">
                                            <Input
                                                type="number"
                                                min="0.1"
                                                step="0.1"
                                                value={line.ufp}
                                                onChange={(e) => updateLine(line.id, { ufp: parseFloat(e.target.value) || 0 })}
                                                className="w-full min-w-[4rem] text-center h-8 font-mono text-gray-700 font-bold bg-gray-50/50"
                                            />
                                        </td>
                                        <td className="p-3 bg-blue-50/30">
                                            <Input
                                                type="number"
                                                value={line.hoursOptimistic.toFixed(1)}
                                                onChange={(e) => updateLine(line.id, { hoursOptimistic: parseFloat(e.target.value) || 0 })}
                                                className="w-full text-center h-8 text-xs font-mono"
                                            />
                                        </td>
                                        <td className="p-3 bg-blue-50/50">
                                            <Input
                                                type="number"
                                                value={line.hoursMostLikely.toFixed(1)}
                                                onChange={(e) => updateLine(line.id, { hoursMostLikely: parseFloat(e.target.value) || 0 })}
                                                className="w-full text-center h-8 font-bold text-blue-700 font-mono"
                                            />
                                        </td>
                                        <td className="p-3 bg-blue-50/30">
                                            <Input
                                                type="number"
                                                value={line.hoursPessimistic.toFixed(1)}
                                                onChange={(e) => updateLine(line.id, { hoursPessimistic: parseFloat(e.target.value) || 0 })}
                                                className="w-full text-center h-8 text-xs font-mono"
                                            />
                                        </td>
                                        <td className="p-3 text-center">
                                            <button
                                                onClick={() => removeLine(line.id)}
                                                className="text-gray-300 hover:text-red-500 transition-colors p-1"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                    <tr className="bg-gray-50/30 border-b border-gray-100">
                                        <td colSpan={2} className="px-3 pb-3 text-right text-xs text-gray-500 font-medium align-middle">
                                            {t.workspace.table.justification}:
                                        </td>
                                        <td colSpan={9} className="px-3 pb-3 pt-1">
                                            <input
                                                type="text"
                                                value={line.justification || ''}
                                                onChange={(e) => updateLine(line.id, { justification: e.target.value })}
                                                placeholder={t.workspace.table.justification + '...'}
                                                className="w-full text-sm bg-white border border-gray-200 rounded px-3 py-1.5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                            />
                                        </td>
                                    </tr>
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </Card>

                <div className="mt-4">
                    <Button onClick={addLine} variant="ghost" className="border-dashed border-2 w-full justify-center text-gray-500 hover:text-blue-600 hover:bg-blue-50 hover:border-blue-200">
                        <Plus size={20} className="mr-2" />
                        {t.workspace.addLine}
                    </Button>
                </div>
            </div>

            {/* Justification Report Modal */}
            {isReportModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">

                        {/* Modal Header */}
                        <div className="px-6 py-4 border-b flex items-center justify-between bg-gray-50/80">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                    <FileText className="text-blue-600" size={20} />
                                    {t.workspace.report?.modalTitle || 'Reporte de Sustentación'}
                                </h3>
                                <p className="text-sm text-gray-500">{project.name} {project.code && `(${project.code})`}</p>
                            </div>
                            <button
                                onClick={() => setIsReportModalOpen(false)}
                                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Body - The Report Content */}
                        <div id="report-content" className="flex-1 overflow-auto p-8 bg-white text-gray-800 text-sm leading-relaxed selection:bg-blue-100">

                            <div className="mb-8 border-b pb-6">
                                <h1 className="text-2xl font-black text-gray-900 mb-2">{project.name}</h1>
                                {project.description && (
                                    <p className="text-gray-600 text-base mb-6">{project.description}</p>
                                )}

                                <h4 className="font-bold text-gray-900 mb-3 uppercase tracking-wider text-xs border-b pb-1 inline-block">
                                    {t.workspace.report?.summary || 'Resumen Ejecutivo'}
                                </h4>

                                <div className="flex gap-12 font-medium bg-gray-50 p-4 rounded-lg border border-gray-100 mb-6">
                                    <div>
                                        <div className="text-gray-500 text-xs uppercase mb-1">{t.workspace.p50}</div>
                                        <div className="text-2xl text-blue-700">{totalP50.toFixed(1)} Hrs</div>
                                    </div>
                                    <div>
                                        <div className="text-gray-500 text-xs uppercase mb-1">{t.workspace.p80}</div>
                                        <div className="text-2xl text-amber-600">{totalP80.toFixed(1)} Hrs</div>
                                    </div>
                                    <div className="opacity-70 border-l pl-8 ml-auto text-right text-xs pt-1">
                                        PDR Base: {settings.pdr_fp}h/FP<br />
                                        Riesgo (Buffer): +{((settings.risk_p80_multiplier - 1) * 100).toFixed(0)}%
                                    </div>
                                </div>

                                {/* Phase Breakdown in Text */}
                                <div className="mb-2 font-bold text-gray-700">{t.workspace.phases?.title || 'Distribución de Fases'}:</div>
                                <ul className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                    {(Object.keys(phaseTotals) as ProjectPhase[]).map(phase => {
                                        const hours = phaseTotals[phase];
                                        if (hours <= 0) return null;
                                        const pct = totalP50 > 0 ? (hours / totalP50) * 100 : 0;
                                        return (
                                            <li key={phase} className="bg-gray-50 rounded border px-3 py-2 text-center">
                                                <div className="text-xs text-gray-500 uppercase font-semibold mb-1">{phase}</div>
                                                <div className="font-medium">{hours.toFixed(1)}h <span className="text-gray-400 text-xs font-normal">({pct.toFixed(0)}%)</span></div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            <div className="mb-4">
                                <h4 className="font-bold text-gray-900 mb-4 uppercase tracking-wider text-xs border-b pb-1 inline-block">
                                    {t.workspace.report?.details || 'Detalle de Esfuerzo y Sustentación'}
                                </h4>

                                <div className="space-y-6">
                                    {lines.map((line, idx) => (
                                        <div key={line.id} className="group">
                                            <div className="flex items-baseline gap-3 mb-1.5">
                                                <span className="text-gray-400 font-mono text-xs">{String(idx + 1).padStart(2, '0')}.</span>
                                                <h5 className="font-bold text-gray-800 text-base flex-1">
                                                    {catalog.find(c => c.id === line.catalogItemId)?.itemType || 'Item'}
                                                    {line.quantity > 1 && <span className="ml-2 text-sm font-normal bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">x{line.quantity}</span>}
                                                </h5>
                                                <div className="font-medium text-blue-700 bg-blue-50 px-3 py-1 rounded border border-blue-100">
                                                    {line.hoursMostLikely.toFixed(1)} Hrs
                                                </div>
                                            </div>

                                            <div className="pl-6 text-gray-600 flex gap-4 text-xs mb-2 opacity-80">
                                                <span>Acción: <strong>{line.actionType}</strong></span>
                                                <span>•</span>
                                                <span>Complejidad: <strong>{line.complexityFactor}x</strong></span>
                                                <span>•</span>
                                                <span>Seniority Base: <strong>{line.seniority}</strong></span>
                                            </div>

                                            <div className="pl-6 relative">
                                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gray-200 rounded-full group-hover:bg-blue-300 transition-colors"></div>
                                                <div className="pl-4 py-1">
                                                    {line.justification ? (
                                                        <div className="text-gray-700 whitespace-pre-wrap">{line.justification}</div>
                                                    ) : (
                                                        <div className="text-gray-400 italic">{t.workspace.report?.noJustification || 'Sin justificación registrada.'}</div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer (Actions) */}
                        <div className="px-6 py-4 border-t bg-gray-50 flex justify-end gap-3">
                            <Button variant="secondary" onClick={() => setIsReportModalOpen(false)}>
                                {t.workspace.report?.closeBtn || 'Cerrar'}
                            </Button>
                            <Button variant="outline" className="gap-2" onClick={handleDownload}>
                                <FileText size={16} />
                                {t.workspace.report?.downloadBtn || 'Descargar Texto'}
                            </Button>
                            <Button
                                variant={isCopied ? "secondary" : "primary"}
                                className={`gap-2 transition-colors ${isCopied ? 'bg-green-600 hover:bg-green-700 text-white border-green-600' : ''}`}
                                onClick={handleCopy}
                            >
                                {isCopied ? <Check size={16} /> : <FileText size={16} />}
                                {isCopied
                                    ? (t.workspace.report?.copiedBtn || '¡Copiado!')
                                    : (t.workspace.report?.copyBtn || 'Copiar al Portapapeles')
                                }
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EstimatorWorkspace;
