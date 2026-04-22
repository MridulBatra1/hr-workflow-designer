import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { EndNodeData } from '../../types/workflow';
import { NODE_TYPE_COLORS } from '../../utils/constants';
import './Nodes.css';

function EndNodeComponent({ data, selected }: NodeProps<EndNodeData>) {
  return (
    <div
      className={`wf-node wf-node--end ${selected ? 'wf-node--selected' : ''}`}
      style={{ borderLeftColor: NODE_TYPE_COLORS.end }}
    >
      <Handle type="target" position={Position.Top} className="wf-handle" />
      <div className="wf-node__icon">⏹</div>
      <div className="wf-node__body">
        <span className="wf-node__label">End</span>
        <span className="wf-node__title">{data.endMessage || 'End'}</span>
      </div>
    </div>
  );
}

export default memo(EndNodeComponent);
