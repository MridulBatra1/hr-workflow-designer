import type { SerializedWorkflow } from '../types/workflow';
import { getNodeTitle } from '../types/workflow';
import type { SimulationResult, SimulationStep } from '../types/api';
import { getAutomationById } from './automations';

/**
 * POST /simulate — accepts a serialized workflow graph and returns
 * a mock step-by-step execution trace.
 *
 * The simulation walks the graph from every Start node, following edges
 * in topological order. Each node type produces a slightly different
 * status message so the result feels realistic.
 */
export async function simulateWorkflow(
  workflow: SerializedWorkflow,
): Promise<SimulationResult> {
  // simulate a short network round-trip
  await new Promise((r) => setTimeout(r, 600));

  const { nodes, edges } = workflow;
  const errors: string[] = [];
  const steps: SimulationStep[] = [];

  if (nodes.length === 0) {
    return { success: false, steps: [], errors: ['Workflow is empty'], totalDuration: 0 };
  }

  // Build adjacency list for traversal
  const adj = new Map<string, string[]>();
  nodes.forEach((n) => adj.set(n.id, []));
  edges.forEach((e) => {
    adj.get(e.source)?.push(e.target);
  });

  // Find the start node(s)
  const startNodes = nodes.filter((n) => n.data.type === 'start');
  if (startNodes.length === 0) {
    errors.push('No Start node found — cannot begin simulation');
    return { success: false, steps: [], errors, totalDuration: 0 };
  }

  // BFS from start node
  const visited = new Set<string>();
  const queue = [startNodes[0].id];
  visited.add(startNodes[0].id);

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    const node = nodes.find((n) => n.id === currentId);
    if (!node) continue;

    const step = buildStep(node);
    steps.push(step);

    const neighbors = adj.get(currentId) || [];
    for (const nId of neighbors) {
      if (!visited.has(nId)) {
        visited.add(nId);
        queue.push(nId);
      }
    }
  }

  // Flag unreachable nodes
  const unreachable = nodes.filter((n) => !visited.has(n.id));
  unreachable.forEach((n) => {
    errors.push(`Node "${getNodeTitle(n.data)}" is unreachable from Start`);
  });

  const totalDuration = steps.reduce((sum, s) => sum + s.duration, 0);
  const success = errors.length === 0 && steps.some((s) => s.nodeType === 'end');

  return { success, steps, errors, totalDuration };
}

// --- helpers ---

function buildStep(node: SerializedWorkflow['nodes'][number]): SimulationStep {
  const base = {
    nodeId: node.id,
    nodeName: getNodeTitle(node.data),
    nodeType: node.data.type,
  };

  switch (node.data.type) {
    case 'start':
      return { ...base, status: 'completed', message: 'Workflow initiated', duration: 50 };

    case 'task':
      return {
        ...base,
        status: 'completed',
        message: node.data.assignee
          ? `Task assigned to ${node.data.assignee}`
          : 'Task completed (no assignee)',
        duration: randomMs(200, 800),
      };

    case 'approval': {
      const approved = Math.random() > 0.2; // 80% chance of approval
      return {
        ...base,
        status: approved ? 'completed' : 'completed',
        message: approved
          ? `Approved by ${node.data.approverRole}`
          : `Pending review from ${node.data.approverRole}`,
        duration: randomMs(500, 2000),
      };
    }

    case 'automatedStep': {
      const action = getAutomationById(node.data.actionId);
      return {
        ...base,
        status: action ? 'completed' : 'skipped',
        message: action
          ? `Executed "${action.label}" successfully`
          : 'No action configured — step skipped',
        duration: action ? randomMs(100, 400) : 0,
      };
    }

    case 'end':
      return { ...base, status: 'completed', message: node.data.endMessage || 'Done', duration: 30 };

    default:
      return { ...base, status: 'skipped', message: 'Unknown node type', duration: 0 };
  }
}

function randomMs(min: number, max: number): number {
  return Math.round(min + Math.random() * (max - min));
}
