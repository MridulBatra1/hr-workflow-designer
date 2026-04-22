import type { NodeType, WorkflowNodeData, StartNodeData, TaskNodeData, ApprovalNodeData, AutomatedStepNodeData, EndNodeData } from '../types/workflow';

/** Human-readable labels for each node type */
export const NODE_TYPE_LABELS: Record<NodeType, string> = {
  start: 'Start',
  task: 'Task',
  approval: 'Approval',
  automatedStep: 'Automated Step',
  end: 'End',
};

/** Accent colors used on node borders and sidebar chips */
export const NODE_TYPE_COLORS: Record<NodeType, string> = {
  start: '#4caf50',
  task: '#42a5f5',
  approval: '#ff9800',
  automatedStep: '#ab47bc',
  end: '#ef5350',
};

/** Icons (emoji) for quick visual scanning */
export const NODE_TYPE_ICONS: Record<NodeType, string> = {
  start: '▶',
  task: '📋',
  approval: '✅',
  automatedStep: '⚙',
  end: '⏹',
};

/** Short blurb shown in the sidebar */
export const NODE_TYPE_DESCRIPTIONS: Record<NodeType, string> = {
  start: 'Workflow entry point',
  task: 'Human task or action',
  approval: 'Manager / HR approval',
  automatedStep: 'System-triggered action',
  end: 'Workflow completion',
};

/** Factory — returns sensible defaults when a new node is dropped */
export function getDefaultNodeData(type: NodeType): WorkflowNodeData {
  switch (type) {
    case 'start':
      return { type: 'start', title: 'Start', metadata: [] } satisfies StartNodeData;
    case 'task':
      return {
        type: 'task',
        title: 'New Task',
        description: '',
        assignee: '',
        dueDate: '',
        customFields: [],
      } satisfies TaskNodeData;
    case 'approval':
      return {
        type: 'approval',
        title: 'Approval',
        approverRole: 'Manager',
        autoApproveThreshold: 0,
      } satisfies ApprovalNodeData;
    case 'automatedStep':
      return {
        type: 'automatedStep',
        title: 'Automated Step',
        actionId: '',
        actionParams: {},
      } satisfies AutomatedStepNodeData;
    case 'end':
      return { type: 'end', endMessage: 'Workflow Complete', showSummary: true } satisfies EndNodeData;
  }
}
