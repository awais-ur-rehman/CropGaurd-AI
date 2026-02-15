export type Region =
  | 'South Asia'
  | 'Sub-Saharan Africa'
  | 'Southeast Asia'
  | 'Latin America'
  | 'General';

export type Severity =
  | 'Critical'
  | 'High'
  | 'Medium'
  | 'Medium-High'
  | 'Low'
  | 'N/A';

export interface Prediction {
  classIndex: number;
  className: string;
  confidence: number;
}

export interface ScanResult {
  predictions: Prediction[];
  imageData: string; // base64 thumbnail
  timestamp: number;
}

export interface RemedyInfo {
  disease: string;
  crop: string;
  severity: Severity;
  remedies: Partial<Record<Region, string[]>>;
}

export interface ScanHistoryEntry {
  id?: number;
  imageData: string;
  predictions: Prediction[];
  disease: string;
  crop: string;
  severity: Severity;
  confidence: number;
  region: Region;
  timestamp: number;
}

export interface ModelLoadingState {
  status: 'idle' | 'loading' | 'ready' | 'error';
  progress: number;
  error?: string;
}
