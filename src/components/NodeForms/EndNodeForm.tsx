import type { EndNodeData } from '../../types/workflow';

interface Props {
  data: EndNodeData;
  onChange: (patch: Partial<EndNodeData>) => void;
}

export default function EndNodeForm({ data, onChange }: Props) {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label">End Message</label>
        <input
          className="form-input"
          value={data.endMessage}
          onChange={(e) => onChange({ endMessage: e.target.value })}
          placeholder="e.g. Onboarding Complete"
        />
      </div>

      <div className="form-group">
        <label className="form-label form-label--toggle">
          <span>Show Summary</span>
          <div
            className={`form-toggle ${data.showSummary ? 'form-toggle--active' : ''}`}
            onClick={() => onChange({ showSummary: !data.showSummary })}
            role="switch"
            aria-checked={data.showSummary}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onChange({ showSummary: !data.showSummary });
              }
            }}
          >
            <div className="form-toggle__thumb" />
          </div>
        </label>
      </div>
    </div>
  );
}
