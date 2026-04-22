/** A mock automation action returned by GET /automations */
export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

/** A single step produced during workflow simulation */
export interface SimulationStep {
  nodeId: string;
  nodeName: string;
  nodeType: string;
  status: 'completed' | 'skipped' | 'failed';
  message: string;
  duration: number; // simulated ms
}

/** Full result from POST /simulate */
export interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  errors: string[];
  totalDuration: number;
}
