import { ReactFlowProvider } from 'reactflow';
import { WorkflowProvider, useWorkflowContext } from './context/WorkflowContext';
import NodePalette from './components/Sidebar/NodePalette';
import WorkflowCanvas from './components/Canvas/WorkflowCanvas';
import FormPanel from './components/NodeForms/FormPanel';
import SandboxPanel from './components/Sandbox/SandboxPanel';
import './App.css';

/**
 * Inner layout — needs to be inside both providers
 * so it can access the workflow context.
 */
function AppLayout() {
  const { selectedNode, updateNodeData, deleteNode, setSelectedNodeId } =
    useWorkflowContext();

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__brand">
          <span className="app-header__logo">⚡</span>
          <h1 className="app-header__title">
            HR Workflow Designer
            <span className="app-header__subtitle">by Tredence Studio</span>
          </h1>
        </div>
      </header>

      <div className="app-body">
        <NodePalette />

        <div className="app-center">
          <WorkflowCanvas />
          <SandboxPanel />
        </div>

        <FormPanel
          node={selectedNode}
          onUpdate={updateNodeData}
          onDelete={deleteNode}
          onClose={() => setSelectedNodeId(null)}
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <WorkflowProvider>
        <AppLayout />
      </WorkflowProvider>
    </ReactFlowProvider>
  );
}
