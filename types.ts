export enum ModuleType {
  DASHBOARD = 'DASHBOARD',
  FAKE_NEWS = 'FAKE_NEWS',
  PHISHING = 'PHISHING',
  FRAUD = 'FRAUD',
  CODE_CORRECTOR = 'CODE_CORRECTOR',
  CODE_SANITIZER = 'CODE_SANITIZER',
  CONFIG_ANALYZER = 'CONFIG_ANALYZER',
  RISK_BRAIN = 'RISK_BRAIN'
}

export enum RiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export interface SecurityAlert {
  id: string;
  type: string;
  message: string;
  severity: RiskLevel;
  timestamp: string;
}

export interface ScanResult {
  score: number;
  status: 'SAFE' | 'WARNING' | 'DANGER';
  details: string[];
}

// Mock Data Interfaces
export interface NewsScenario {
  headline: string;
  content: string;
  source: string;
  isFake: boolean;
  confidence: number;
}

export interface EmailScenario {
  subject: string;
  sender: string;
  body: string;
  isPhishing: boolean;
  riskScore: number;
}
