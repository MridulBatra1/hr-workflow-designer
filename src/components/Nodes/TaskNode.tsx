import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { TaskNodeData } from '../../types/workflow';
import { NODE_TYPE_COLORS } from '../../utils/constants';
import './Nodes.css';

function TaskNodeComponent({ data, selected }: NodeProps<TaskNodeData>) {
  return (
    <div
      className={`wf-node wf-node--task ${selected ? 'wf-node--selected' : ''}`}
      style={{ borderLeftColor: NODE_TYPE_COLORS.task }}
    >
      <Handle type="target" position={Position.Top} className="wf-handle" />
      <div className="wf-node__icon">📋</div>
      <div className="wf-node__body">
        <span className="wf-node__label">Task</span>
        <span className="wf-node__title">{data.title}</span>
        {data.assignee && (
          <span className="wf-node__meta">👤 {data.assignee}</span>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="wf-handle" />
    </div>
  );
}

export default memo(TaskNodeComponent);
