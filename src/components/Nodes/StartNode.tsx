import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { StartNodeData } from '../../types/workflow';
import { NODE_TYPE_COLORS } from '../../utils/constants';
import './Nodes.css';

function StartNodeComponent({ data, selected }: NodeProps<StartNodeData>) {
  return (
    <div
      className={`wf-node wf-node--start ${selected ? 'wf-node--selected' : ''}`}
      style={{ borderLeftColor: NODE_TYPE_COLORS.start }}
    >
      <div className="wf-node__icon">▶</div>
      <div className="wf-node__body">
        <span className="wf-node__label">Start</span>
        <span className="wf-node__title">{data.title}</span>
      </div>
      <Handle type="source" position={Position.Bottom} className="wf-handle" />
    </div>
  );
}

export default memo(StartNodeComponent);
