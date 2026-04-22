import type { TaskNodeData } from '../../types/workflow';
import KeyValueEditor from '../shared/KeyValueEditor';

interface Props {
  data: TaskNodeData;
  onChange: (patch: Partial<TaskNodeData>) => void;
}

export default function TaskNodeForm({ data, onChange }: Props) {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label">
          Title <span className="form-required">*</span>
        </label>
        <input
          className="form-input"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g. Collect Documents"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea
          className="form-textarea"
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="What needs to be done..."
          rows={3}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Assignee</label>
        <input
          className="form-input"
          value={data.assignee}
          onChange={(e) => onChange({ assignee: e.target.value })}
          placeholder="e.g. John Smith"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Due Date</label>
        <input
          className="form-input"
          type="date"
          value={data.dueDate}
          onChange={(e) => onChange({ dueDate: e.target.value })}
        />
      </div>

      <KeyValueEditor
        label="Custom Fields"
        pairs={data.customFields}
        onChange={(customFields) => onChange({ customFields })}
      />
    </div>
  );
}
