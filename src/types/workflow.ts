export type NodeType = 'start' | 'task' | 'approval' | 'automatedStep' | 'end';

export interface KeyValuePair {
  key: string;
  value: string;
}

// -- Per-node data shapes --

export interface StartNodeData {
  type: 'start';
  title: string;
  metadata: KeyValuePair[];
}

export interface TaskNodeData {
  type: 'task';
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: KeyValuePair[];
}

export interface ApprovalNodeData {
  type: 'approval';
  title: string;
  approverRole: string;
  autoApproveThreshold: number;
}

export interface AutomatedStepNodeData {
  type: 'automatedStep';
  title: string;
  actionId: string;
  actionParams: Record<string, string>;
}

export interface EndNodeData {
  type: 'end';
  title?: string;
  endMessage: string;
  showSummary: boolean;
}

/** Returns a display-friendly label for any node, regardless of type */
export function getNodeTitle(data: WorkflowNodeData): string {
  if (data.type === 'end') return data.endMessage || 'End';
  return data.title || data.type;
}

/** Union of all possible node data shapes */
export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData;

/**
 * Serialized workflow format for export / simulation.
 * Keeps it decoupled from React Flow internals.
 */
export interface SerializedWorkflow {
  nodes: Array<{
    id: string;
    type: NodeType;
    position: { x: number; y: number };
    data: WorkflowNodeData;
  }>;
  edges: Array<{
    id: string;
    source: string;
    target: string;
  }>;
}
