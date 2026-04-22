import { useCallback, useRef, type DragEvent } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  type ReactFlowInstance,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflowContext } from '../../context/WorkflowContext';
import { nodeTypes } from '../Nodes/nodeTypes';
import { NODE_TYPE_COLORS } from '../../utils/constants';
import type { NodeType, WorkflowNodeData } from '../../types/workflow';
import type { Node } from 'reactflow';
import './WorkflowCanvas.css';

export default function WorkflowCanvas() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    setSelectedNodeId,
  } = useWorkflowContext();

  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const reactFlowInstance = useRef<ReactFlowInstance | null>(null);

  const onInit = useCallback((instance: ReactFlowInstance) => {
    reactFlowInstance.current = instance;
  }, []);

  // Handle dropping a node from the sidebar
  const onDragOver = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();

      const type = e.dataTransfer.getData('application/reactflow') as NodeType;
      if (!type || !reactFlowInstance.current || !reactFlowWrapper.current) return;

      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = reactFlowInstance.current.screenToFlowPosition({
        x: e.clientX - bounds.left,
        y: e.clientY - bounds.top,
      });

      addNode(type, position);
    },
    [addNode],
  );

  // When a node is clicked, open the form panel
  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node<WorkflowNodeData>) => {
      setSelectedNodeId(node.id);
    },
    [setSelectedNodeId],
  );

  // Click on empty canvas => deselect
  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, [setSelectedNodeId]);

  return (
    <div className="workflow-canvas" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={onInit}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        deleteKeyCode={['Backspace', 'Delete']}
        defaultEdgeOptions={{ animated: true, style: { stroke: '#5c6bc0', strokeWidth: 2 } }}
        connectionLineStyle={{ stroke: '#5c6bc0', strokeWidth: 2 }}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#333a4a" gap={20} size={1} />
        <Controls
          showInteractive={false}
          className="canvas-controls"
        />
        <MiniMap
          nodeColor={(node) => {
            const type = node.type as NodeType;
            return NODE_TYPE_COLORS[type] || '#666';
          }}
          maskColor="rgba(15, 17, 23, 0.7)"
          className="canvas-minimap"
        />
      </ReactFlow>
    </div>
  );
}
