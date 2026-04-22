import type { ApprovalNodeData } from '../../types/workflow';

interface Props {
  data: ApprovalNodeData;
  onChange: (patch: Partial<ApprovalNodeData>) => void;
}

const APPROVER_ROLES = ['Manager', 'HRBP', 'Director', 'VP', 'CTO'];

export default function ApprovalNodeForm({ data, onChange }: Props) {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label">Title</label>
        <input
          className="form-input"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g. Manager Approval"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Approver Role</label>
        <select
          className="form-select"
          value={data.approverRole}
          onChange={(e) => onChange({ approverRole: e.target.value })}
        >
          <option value="">Select a role...</option>
          {APPROVER_ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">
          Auto-approve Threshold
          <span className="form-hint">
            {' '}(auto-approve if amount ≤ this value, 0 = disabled)
          </span>
        </label>
        <input
          className="form-input"
          type="number"
          min={0}
          value={data.autoApproveThreshold}
          onChange={(e) =>
            onChange({ autoApproveThreshold: Math.max(0, Number(e.target.value)) })
          }
        />
      </div>
    </div>
  );
}
