import { createContext, useContext, type ReactNode } from 'react';
import type { Node, Edge, OnNodesChange, OnEdgesChange, Connection } from 'reactflow';
import type { WorkflowNodeData, NodeType } from '../types/workflow';
import { useWorkflow } from '../hooks/useWorkflow';

interface WorkflowContextValue {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  setNodes: React.Dispatch<React.SetStateAction<Node<WorkflowNodeData>[]>>;
  setEdges: React.Dispatch<React.SetStateAction<Edge[]>>;
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: (connection: Connection) => void;
  addNode: (type: NodeType, position: { x: number; y: number }) => string;
  updateNodeData: (nodeId: string, patch: Partial<WorkflowNodeData>) => void;
  deleteNode: (nodeId: string) => void;
  selectedNodeId: string | null;
  setSelectedNodeId: (id: string | null) => void;
  selectedNode: Node<WorkflowNodeData> | null;
}

const WorkflowContext = createContext<WorkflowContextValue | null>(null);

export function WorkflowProvider({ children }: { children: ReactNode }) {
  const workflow = useWorkflow();
  return (
    <WorkflowContext.Provider value={workflow}>
      {children}
    </WorkflowContext.Provider>
  );
}

export function useWorkflowContext() {
  const ctx = useContext(WorkflowContext);
  if (!ctx) throw new Error('useWorkflowContext must be used within <WorkflowProvider>');
  return ctx;
}
