export type ComplexityLevel = 'Low' | 'Medium' | 'High';
export type SizingMethod = 'FP' | 'CFP';
export type RequirementType = 'New' | 'Enhancement' | 'Fix';
export type RequirementStage = 'Exploratory' | 'Committed';
export type ProjectPhase = 'Analysis' | 'Design' | 'Build' | 'Test' | 'Deploy';
export type TaxonomyCategory = 'UI' | 'API' | 'DB' | 'Integration' | 'Process' | 'DevOps';
export type ActionType = 'New' | 'Modify' | 'Delete';

export interface Project {
    id: string;
    client: string;
    name: string;
    code: string;
    description: string;
    createdAt: string;
    updatedAt: string;
}

export interface EstimationSettings {
    id: string;
    projectId: string | 'GLOBAL'; // GLOBAL for defaults
    pdr_fp: number; // Hours per Function Point
    pdr_cfp: number; // Hours per COSMIC Function Point
    hourlyRate: number;
    currency: string;
    risk_p80_multiplier: number; // e.g. 1.2 for 20% buffer
    asvs_level_target: 'L1' | 'L2' | 'L3';
    createdAt: string;
}

export interface ScopeBoundary {
    id: string;
    definition: string;
    inScope: boolean;
}

export interface Assumption {
    id: string;
    text: string;
    validated: boolean;
}

export interface Risk {
    id: string;
    text: string;
    impact: 'Low' | 'Medium' | 'High';
    probability: 'Low' | 'Medium' | 'High';
}

export interface Requirement {
    id: string;
    projectId: string;
    title: string;
    description: string;
    type: RequirementType;
    businessDomain: string;
    stage: RequirementStage;
    acceptanceCriteria: string;
    asvsLevelTarget: string;
    version: string;
    createdAt: string;
    updatedAt: string;
}

export interface ComplexityDriver {
    id: string;
    name: string; // e.g. "Number of Fields"
    value: string | number;
    weight: number;
}

export interface CatalogItem {
    id: string;
    category: TaxonomyCategory;
    itemType: string; // e.g., 'UI_Screen', 'API_Endpoint'
    baseSize: number; // Default FP/CFP
    sizingMethod: SizingMethod;
    complexityDrivers: ComplexityDriver[];
    // Legacy fields for backward compatibility/MVP
    count?: number;
    complexityLevel?: ComplexityLevel;
    attributesJson?: string;
    requirementId?: string;
}

export type SeniorityLevel = 'Junior' | 'Mid-Senior' | 'Senior';

export interface EstimateLine {
    id: string;
    estimateId: string;
    catalogItemId?: string;
    description: string;
    quantity: number;
    sizingMethod: SizingMethod;
    actionType: ActionType; // Impact factor (New 1.0, Mod 0.5, Del 0.15)
    seniority: SeniorityLevel; // Productivity adjustment
    ufp: number; // Unadjusted Function Points
    complexityFactor: number;
    justification?: string; // Qualitative reason for effort
    // 3-Point Estimation
    hoursOptimistic: number;
    hoursMostLikely: number;
    hoursPessimistic: number;
    phaseDistribution: Record<ProjectPhase, number>; // % of effort per phase
}

export interface MonteCarloResult {
    p50: number;
    p80: number;
    p90: number;
    iterations: number;
    histogram: { bin: number; frequency: number }[];
}

export interface Estimate {
    id: string;
    projectId: string; // Link to Project
    name: string;
    status: 'Draft' | 'Baseline' | 'Approved';
    settingsSnapshot: EstimationSettings; // Copy of settings used
    items: EstimateLine[];
    monteCarloResult?: MonteCarloResult;
    totalHoursP50: number;
    totalHoursP80: number;
    createdAt: string;
    updatedAt: string;
}

export interface ChangeRequest {
    id: string;
    requirementId: string;
    description: string;
    rationale: string;
    date: string;
    author: string;
    status: 'Pending' | 'Approved' | 'Rejected';
}

export interface DeltaEstimate {
    id: string;
    changeRequestId: string;
    deltaHours: number;
    newP50: number;
    newP80: number;
}

export interface AuditEvent {
    id: string;
    targetId: string;
    targetType: 'Requirement' | 'Estimate' | 'ChangeRequest';
    timestamp: string;
    user: string;
    action: 'Create' | 'Update' | 'Delete';
    previousValue: string | null;
    newValue: string | null;
    reason?: string;
}
