import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { ApprovalNodeData } from '../../types/workflow';
import { NODE_TYPE_COLORS } from '../../utils/constants';
import './Nodes.css';

function ApprovalNodeComponent({ data, selected }: NodeProps<ApprovalNodeData>) {
  return (
    <div
      className={`wf-node wf-node--approval ${selected ? 'wf-node--selected' : ''}`}
      style={{ borderLeftColor: NODE_TYPE_COLORS.approval }}
    >
      <Handle type="target" position={Position.Top} className="wf-handle" />
      <div className="wf-node__icon">✅</div>
      <div className="wf-node__body">
        <span className="wf-node__label">Approval</span>
        <span className="wf-node__title">{data.title}</span>
        {data.approverRole && (
          <span className="wf-node__meta">🔑 {data.approverRole}</span>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="wf-handle" />
    </div>
  );
}

export default memo(ApprovalNodeComponent);
