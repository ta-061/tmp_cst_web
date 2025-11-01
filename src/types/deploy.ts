// path: src/types/deploy.ts

export type DeployStatus = 'queued' | 'running' | 'succeeded' | 'failed';

export interface Deploy {
  buildId: string;
  status: DeployStatus;
  executedAt: string; // ISO 8601 datetime string
}
