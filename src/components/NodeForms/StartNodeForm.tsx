import type { StartNodeData } from '../../types/workflow';
import KeyValueEditor from '../shared/KeyValueEditor';

interface Props {
  data: StartNodeData;
  onChange: (patch: Partial<StartNodeData>) => void;
}

export default function StartNodeForm({ data, onChange }: Props) {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label">Start Title</label>
        <input
          className="form-input"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g. Onboarding Begins"
        />
      </div>

      <KeyValueEditor
        label="Metadata"
        pairs={data.metadata}
        onChange={(metadata) => onChange({ metadata })}
      />
    </div>
  );
}
