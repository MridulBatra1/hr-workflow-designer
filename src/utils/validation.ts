import type { Node, Edge } from 'reactflow';
import type { WorkflowNodeData } from '../types/workflow';
import { getNodeTitle } from '../types/workflow';

export interface ValidationError {
  nodeId?: string;
  message: string;
  severity: 'error' | 'warning';
}

/**
 * Runs a set of structural checks against the current workflow graph.
 * Returns an array of errors/warnings — empty means everything is valid.
 */
export function validateWorkflow(
  nodes: Node<WorkflowNodeData>[],
  edges: Edge[],
): ValidationError[] {
  const errors: ValidationError[] = [];

  if (nodes.length === 0) {
    errors.push({ message: 'Workflow is empty — add some nodes first', severity: 'error' });
    return errors;
  }

  // --- Start / End node checks ---
  const startNodes = nodes.filter((n) => n.data.type === 'start');
  const endNodes = nodes.filter((n) => n.data.type === 'end');

  if (startNodes.length === 0) {
    errors.push({ message: 'Workflow must have a Start node', severity: 'error' });
  }
  if (startNodes.length > 1) {
    startNodes.slice(1).forEach((n) =>
      errors.push({ nodeId: n.id, message: 'Only one Start node is allowed', severity: 'error' }),
    );
  }
  if (endNodes.length === 0) {
    errors.push({ message: 'Workflow must have at least one End node', severity: 'error' });
  }

  // Start nodes should have no incoming edges
  startNodes.forEach((sn) => {
    if (edges.some((e) => e.target === sn.id)) {
      errors.push({
        nodeId: sn.id,
        message: 'Start node should not have incoming connections',
        severity: 'error',
      });
    }
  });

  // End nodes should have no outgoing edges
  endNodes.forEach((en) => {
    if (edges.some((e) => e.source === en.id)) {
      errors.push({
        nodeId: en.id,
        message: 'End node should not have outgoing connections',
        severity: 'warning',
      });
    }
  });

  // --- Connectivity check ---
  const connectedIds = new Set<string>();
  edges.forEach((e) => {
    connectedIds.add(e.source);
    connectedIds.add(e.target);
  });

  if (nodes.length > 1) {
    nodes.forEach((node) => {
      if (!connectedIds.has(node.id)) {
        errors.push({
          nodeId: node.id,
          message: `"${getNodeTitle(node.data)}" is disconnected`,
          severity: 'error',
        });
      }
    });
  }

  // --- Cycle detection (DFS) ---
  if (detectCycle(nodes, edges)) {
    errors.push({ message: "Workflow contains a cycle — that's not allowed", severity: 'error' });
  }

  return errors;
}

// Basic DFS cycle detection on a directed graph
function detectCycle(nodes: Node[], edges: Edge[]): boolean {
  const adj = new Map<string, string[]>();
  nodes.forEach((n) => adj.set(n.id, []));
  edges.forEach((e) => {
    adj.get(e.source)?.push(e.target);
  });

  const visited = new Set<string>();
  const stack = new Set<string>();

  function dfs(id: string): boolean {
    visited.add(id);
    stack.add(id);
    for (const neighbor of adj.get(id) || []) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) return true;
      } else if (stack.has(neighbor)) {
        return true;
      }
    }
    stack.delete(id);
    return false;
  }

  for (const node of nodes) {
    if (!visited.has(node.id) && dfs(node.id)) return true;
  }
  return false;
}
