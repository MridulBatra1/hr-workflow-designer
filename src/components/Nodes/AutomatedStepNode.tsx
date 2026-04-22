import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { AutomatedStepNodeData } from '../../types/workflow';
import { NODE_TYPE_COLORS } from '../../utils/constants';
import { getAutomationById } from '../../api/automations';
import './Nodes.css';

function AutomatedStepNodeComponent({ data, selected }: NodeProps<AutomatedStepNodeData>) {
  const action = data.actionId ? getAutomationById(data.actionId) : null;

  return (
    <div
      className={`wf-node wf-node--automated ${selected ? 'wf-node--selected' : ''}`}
      style={{ borderLeftColor: NODE_TYPE_COLORS.automatedStep }}
    >
      <Handle type="target" position={Position.Top} className="wf-handle" />
      <div className="wf-node__icon">⚙</div>
      <div className="wf-node__body">
        <span className="wf-node__label">Automated</span>
        <span className="wf-node__title">{data.title}</span>
        {action && (
          <span className="wf-node__meta">🔧 {action.label}</span>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="wf-handle" />
    </div>
  );
}

export default memo(AutomatedStepNodeComponent);
