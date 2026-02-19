
export enum ProductType {
  COCOA = 'Cocoa',
  CASHEW = 'Cashew'
}

export enum AlertLevel {
  CRITICAL = 'Critical',
  WARNING = 'Warning',
  GOOD = 'Good'
}

export interface Metric {
  label: string;
  value: string | number;
  unit?: string;
  change?: number;
  trend?: 'up' | 'down' | 'stable';
  status: AlertLevel;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  image?: string; // base64
}

export interface AIAnalysisResult {
  defectRate: number;
  qualityScore: number;
  grade: string;
  recommendations: string[];
}

export interface VisionAnalysisResult {
  qualityScore: number;
  grade: string;
  defects: string[];
  attributes: {
    color?: string;
    fermentationLevel?: string; // Cocoa
    cutTestResult?: string; // Cocoa
    kernelSize?: string; // Cashew
    brokenPercentage?: number; // Cashew
    surfaceCondition?: string; // Cashew
  };
  recommendation: string;
  rootCause?: string;
}

export type BatchStatus = 'PASS' | 'FAIL' | 'FLAGGED';

export interface Batch {
  id: string;
  supplier: string;
  region: string;
  date: string;
  product: ProductType;
  qualityScore: number;
  moisture: number;
  defects: string[];
  aiComments: string;
  rootCause?: string;
  correctiveAction?: string;
  status: BatchStatus;
}

export interface Anomaly {
  id: string;
  title: string;
  message: string;
  rootCause?: string;
  correctiveAction?: string;
  level: AlertLevel; 
  category: 'Moisture' | 'Quality' | 'Machine' | 'Environment' | 'Processing';
  timestamp: string;
  product?: 'Cocoa' | 'Cashew' | 'System';
}

export interface TraceabilityMetric {
  label: string;
  value: string;
  status?: 'good' | 'warning' | 'critical';
}

export interface TraceabilityStage {
  stage: 'Farm' | 'Transport' | 'Warehouse' | 'Factory' | 'Export';
  location: string;
  date: string;
  operator: string;
  metrics: TraceabilityMetric[];
}

export interface SupplierProfile {
  id: string;
  name: string;
  region: string;
  gradeScore: number;
  consistencyIndex: number; // 0-100
  riskScore: number; // 0-100 (Lower is better)
  status: 'Preferred' | 'Active' | 'Under Review';
}

export type UserRole = 'ADMIN' | 'MANAGER' | 'QUALITY_OFFICER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}
