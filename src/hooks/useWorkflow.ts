import { useCallback, useState } from 'react';
import {
  useNodesState,
  useEdgesState,
  addEdge,
  type Connection,
  type Node,
} from 'reactflow';
import { v4 as uuidv4 } from 'uuid';
import type { WorkflowNodeData, NodeType } from '../types/workflow';
import { getDefaultNodeData } from '../utils/constants';

/**
 * Core hook — owns the React Flow nodes/edges state plus
 * a handful of helper functions the rest of the app needs.
 */
export function useWorkflow() {
  const [nodes, setNodes, onNodesChange] = useNodesState<WorkflowNodeData>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Wire up new edges
  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => addEdge({ ...connection, animated: true, style: { stroke: '#5c6bc0' } }, eds));
    },
    [setEdges],
  );

  // Drop a new node onto the canvas
  const addNode = useCallback(
    (type: NodeType, position: { x: number; y: number }) => {
      const id = uuidv4();
      const newNode: Node<WorkflowNodeData> = {
        id,
        type,
        position,
        data: getDefaultNodeData(type),
      };
      setNodes((prev) => [...prev, newNode]);
      return id;
    },
    [setNodes],
  );

  // Patch data on a specific node (used by the form panel)
  const updateNodeData = useCallback(
    (nodeId: string, patch: Partial<WorkflowNodeData>) => {
      setNodes((prev) =>
        prev.map((n) =>
          n.id === nodeId ? { ...n, data: { ...n.data, ...patch } as WorkflowNodeData } : n,
        ),
      );
    },
    [setNodes],
  );

  // Delete a node and any edges attached to it
  const deleteNode = useCallback(
    (nodeId: string) => {
      setNodes((prev) => prev.filter((n) => n.id !== nodeId));
      setEdges((prev) => prev.filter((e) => e.source !== nodeId && e.target !== nodeId));
      if (selectedNodeId === nodeId) setSelectedNodeId(null);
    },
    [setNodes, setEdges, selectedNodeId],
  );

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) ?? null;

  return {
    nodes,
    edges,
    setNodes,
    setEdges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeData,
    deleteNode,
    selectedNodeId,
    setSelectedNodeId,
    selectedNode,
  };
}
