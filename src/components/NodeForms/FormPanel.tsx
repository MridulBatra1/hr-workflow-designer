import type { Node } from 'reactflow';
import type { WorkflowNodeData } from '../../types/workflow';
import { NODE_TYPE_LABELS, NODE_TYPE_COLORS, NODE_TYPE_ICONS } from '../../utils/constants';
import StartNodeForm from './StartNodeForm';
import TaskNodeForm from './TaskNodeForm';
import ApprovalNodeForm from './ApprovalNodeForm';
import AutomatedStepForm from './AutomatedStepForm';
import EndNodeForm from './EndNodeForm';
import './NodeForms.css';

interface Props {
  node: Node<WorkflowNodeData> | null;
  onUpdate: (nodeId: string, patch: Partial<WorkflowNodeData>) => void;
  onDelete: (nodeId: string) => void;
  onClose: () => void;
}

export default function FormPanel({ node, onUpdate, onDelete, onClose }: Props) {
  if (!node) {
    return (
      <div className="form-panel form-panel--empty">
        <div className="form-panel__placeholder">
          <span className="form-panel__placeholder-icon">🖱️</span>
          <p>Select a node on the canvas to edit its properties</p>
        </div>
      </div>
    );
  }

  const { data } = node;
  const type = data.type;
  const color = NODE_TYPE_COLORS[type];
  const handleChange = (patch: Partial<WorkflowNodeData>) => onUpdate(node.id, patch);

  return (
    <div className="form-panel">
      <div className="form-panel__header" style={{ borderBottomColor: color }}>
        <div className="form-panel__header-info">
          <span className="form-panel__type-icon">{NODE_TYPE_ICONS[type]}</span>
          <span className="form-panel__type-label" style={{ color }}>
            {NODE_TYPE_LABELS[type]} Node
          </span>
        </div>
        <button className="form-panel__close" onClick={onClose} title="Close panel">
          ×
        </button>
      </div>

      <div className="form-panel__body">
        {type === 'start' && <StartNodeForm data={data} onChange={handleChange} />}
        {type === 'task' && <TaskNodeForm data={data} onChange={handleChange} />}
        {type === 'approval' && <ApprovalNodeForm data={data} onChange={handleChange} />}
        {type === 'automatedStep' && <AutomatedStepForm data={data} onChange={handleChange} />}
        {type === 'end' && <EndNodeForm data={data} onChange={handleChange} />}
      </div>

      <div className="form-panel__footer">
        <button
          className="form-panel__delete-btn"
          onClick={() => onDelete(node.id)}
        >
          🗑 Delete Node
        </button>
      </div>
    </div>
  );
}
