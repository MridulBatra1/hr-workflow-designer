import type { Node, Edge } from 'reactflow';
import type { WorkflowNodeData, SerializedWorkflow, NodeType } from '../types/workflow';

/**
 * Converts the React Flow graph into a plain JSON object
 * suitable for export or sending to the simulation API.
 */
export function serializeWorkflow(
  nodes: Node<WorkflowNodeData>[],
  edges: Edge[],
): SerializedWorkflow {
  return {
    nodes: nodes.map((n) => ({
      id: n.id,
      type: n.type as NodeType,
      position: n.position,
      data: n.data,
    })),
    edges: edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
    })),
  };
}

/**
 * Restores a previously serialized workflow back into
 * React Flow node / edge arrays.
 */
export function deserializeWorkflow(
  workflow: SerializedWorkflow,
): { nodes: Node<WorkflowNodeData>[]; edges: Edge[] } {
  const nodes: Node<WorkflowNodeData>[] = workflow.nodes.map((n) => ({
    id: n.id,
    type: n.type,
    position: n.position,
    data: n.data,
  }));

  const edges: Edge[] = workflow.edges.map((e) => ({
    id: e.id,
    source: e.source,
    target: e.target,
    animated: true,
  }));

  return { nodes, edges };
}

/** Quick helper — triggers a JSON file download in the browser */
export function downloadJson(data: unknown, filename: string) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
