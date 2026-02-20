import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from 'recharts';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Button } from './components/ui/Button';
import CatalogPage from './features/catalog/CatalogPage';
import EstimationsPage from './features/estimation/EstimationsPage';
import SettingsPage from './features/settings/SettingsPage';
import EstimatorWorkspace from './features/estimation/EstimatorWorkspace';
import { estimationService } from './features/estimation/estimationService';
import { catalogService } from './features/catalog/catalogService';
import { useLanguage } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { LoginPage } from './features/auth/LoginPage';
import HelpPage from './features/help/HelpPage';

// Placeholder Pages
const Dashboard = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [projectCount, setProjectCount] = useState(0);
    const [topActivities, setTopActivities] = useState<{ name: string, count: number, size: number }[]>([]);

    // New KPI & Chart States
    const [totalFP, setTotalFP] = useState(0);
    const [totalEffort, setTotalEffort] = useState(0);
    const [effortDistribution, setEffortDistribution] = useState<{ name: string, value: number }[]>([]);
    const [projectSizing, setProjectSizing] = useState<{ name: string, FP: number, Hours: number }[]>([]);

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

    useEffect(() => {
        const loadDashboardData = async () => {
            try {
                const [projects, catalogItems] = await Promise.all([
                    estimationService.getProjects(),
                    catalogService.getItems()
                ]);

                setProjectCount(projects.length);

                // Aggregate activities across all projects
                const activityMap: Record<string, { name: string, count: number, size: number }> = {};
                const catalogMap = new Map(catalogItems.map(item => [item.id, item]));

                let aggregateTotalFP = 0;
                let aggregateTotalHours = 0;
                const phaseTotals: Record<string, number> = {
                    Analysis: 0,
                    Design: 0,
                    Build: 0,
                    Test: 0,
                    Deploy: 0
                };

                const projectSizingData: any[] = [];

                for (const project of projects) {
                    const lines = await estimationService.getLines(project.id);
                    let projFP = 0;
                    let projHours = 0;

                    if (lines && lines.length > 0) {
                        for (const line of lines) {
                            const lineHours = Number(line.hoursMostLikely) || 0;
                            projFP += line.ufp || 0;
                            projHours += lineHours;

                            // Phase distribution (MVP uses fallback if undefined)
                            if (line.phaseDistribution) {
                                Object.entries(line.phaseDistribution).forEach(([phase, pct]) => {
                                    phaseTotals[phase] += lineHours * (pct as number);
                                });
                            } else {
                                // Default MVP Split
                                phaseTotals.Analysis += lineHours * 0.15;
                                phaseTotals.Design += lineHours * 0.15;
                                phaseTotals.Build += lineHours * 0.40;
                                phaseTotals.Test += lineHours * 0.20;
                                phaseTotals.Deploy += lineHours * 0.10;
                            }

                            if (!line.catalogItemId) continue;
                            const key = line.catalogItemId;

                            if (!activityMap[key]) {
                                const catalogItem = catalogMap.get(key);
                                activityMap[key] = {
                                    name: catalogItem ? catalogItem.itemType : 'Custom Component',
                                    count: 0,
                                    size: 0
                                };
                            }
                            activityMap[key].count += 1;
                            activityMap[key].size += line.ufp || 0;
                        }
                    }

                    aggregateTotalFP += projFP;
                    aggregateTotalHours += projHours;

                    projectSizingData.push({
                        name: project.name.length > 20 ? project.name.substring(0, 20) + '...' : project.name,
                        FP: Math.round(projFP),
                        Hours: Math.round(projHours)
                    });
                }

                // Format phase data for recharts
                const effortData = Object.entries(phaseTotals)
                    .filter(([_, val]) => !isNaN(val) && val > 0)
                    .map(([name, value]) => ({
                        name: t.workspace?.phases?.[name.toLowerCase() as keyof typeof t.workspace.phases] || name,
                        value: Math.round(Number(value))
                    }));

                setTotalFP(Math.round(aggregateTotalFP));
                setTotalEffort(Math.round(aggregateTotalHours));
                setEffortDistribution(effortData);
                setProjectSizing(projectSizingData);

                // Sort by count descending, then size descending
                const sortedActivities = Object.values(activityMap)
                    .sort((a, b) => b.count - a.count || b.size - a.size)
                    .slice(0, 5); // Take top 5


                setTopActivities(sortedActivities);
            } catch (error) {
                console.error("Failed to load dashboard stats", error);
            }
        };

        loadDashboardData();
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

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-h2 mb-1">{t.dashboard.welcome}</h2>
                    <p className="text-muted">{t.dashboard.subtitle}</p>
                </div>
                <Button variant="primary" onClick={handleNewProject}>{t.dashboard.newProject}</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <h3 className="text-sm font-semibold text-gray-500 mb-2">{t.dashboard.stats.activeProjects}</h3>
                    <p className="text-3xl font-bold text-blue-600">{projectCount}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <h3 className="text-sm font-semibold text-gray-500 mb-2">{t.dashboard.stats.totalEffort}</h3>
                    <p className="text-3xl font-bold text-indigo-600">{totalEffort}h</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <h3 className="text-sm font-semibold text-gray-500 mb-2">{t.dashboard.stats.totalSize}</h3>
                    <p className="text-3xl font-bold text-purple-600">{totalFP} FP</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <h3 className="text-sm font-semibold text-gray-500 mb-2">{t.dashboard.stats.avgProjectSize}</h3>
                    <p className="text-3xl font-bold text-teal-600">{projectCount > 0 ? Math.round(totalFP / projectCount) : 0} FP</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                {/* Effort Distribution Pie Chart */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 lg:col-span-1">
                    <h3 className="text-lg font-semibold mb-4">{t.dashboard.stats.effortDistribution}</h3>
                    {effortDistribution.length > 0 ? (
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={effortDistribution}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {effortDistribution.map((_, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <RechartsTooltip formatter={(value) => `${value}h`} />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-64 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                            <p className="text-gray-500 font-medium">{t.dashboard.stats.topActivitiesEmpty}</p>
                        </div>
                    )}
                </div>

                {/* Project Sizing Bar Chart */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 lg:col-span-2">
                    <h3 className="text-lg font-semibold mb-4">{t.dashboard.stats.projectSizing}</h3>
                    {projectSizing.length > 0 ? (
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={projectSizing}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                    <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
                                    <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
                                    <RechartsTooltip />
                                    <Legend />
                                    <Bar yAxisId="left" dataKey="Hours" fill="#8884d8" name="Hours" radius={[4, 4, 0, 0]} />
                                    <Bar yAxisId="right" dataKey="FP" fill="#82ca9d" name="FP" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-64 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                            <p className="text-gray-500 font-medium">{t.dashboard.stats.topActivitiesEmpty}</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold mb-4">{t.dashboard.stats.topActivitiesTitle}</h3>
                    {topActivities.length > 0 ? (
                        <div className="space-y-3">
                            {topActivities.map((act, idx) => (
                                <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-100">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-sm flex items-center justify-center">
                                            {idx + 1}
                                        </div>
                                        <span className="font-medium text-gray-800">{act.name}</span>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-sm font-semibold text-gray-900">{act.count} {t.dashboard.stats.uses}</span>
                                        <div className="text-xs text-gray-500 mt-1">{act.size.toFixed(1)} {t.dashboard.stats.fpTotal}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-32 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                            <p className="text-gray-500 font-medium">{t.dashboard.stats.topActivitiesEmpty}</p>
                            <p className="text-xs text-gray-400 mt-1">{t.dashboard.stats.emptySubtitle}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};



function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />

                    <Route path="/" element={
                        <ProtectedRoute>
                            <Layout />
                        </ProtectedRoute>
                    }>
                        <Route index element={<Dashboard />} />
                        <Route path="catalog" element={<CatalogPage />} />
                        <Route path="estimations" element={<EstimationsPage />} />
                        <Route path="estimations/:id/edit" element={<EstimatorWorkspace />} />
                        <Route path="settings" element={<SettingsPage />} />
                        <Route path="help" element={<HelpPage />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
