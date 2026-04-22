import type { AutomatedStepNodeData } from '../../types/workflow';
import { useAutomations } from '../../hooks/useAutomations';

interface Props {
  data: AutomatedStepNodeData;
  onChange: (patch: Partial<AutomatedStepNodeData>) => void;
}

export default function AutomatedStepForm({ data, onChange }: Props) {
  const { automations, loading } = useAutomations();

  const selectedAction = automations.find((a) => a.id === data.actionId);

  const handleActionChange = (actionId: string) => {
    // reset params when switching actions
    onChange({ actionId, actionParams: {} });
  };

  const handleParamChange = (param: string, value: string) => {
    onChange({
      actionParams: { ...data.actionParams, [param]: value },
    });
  };

  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label">Title</label>
        <input
          className="form-input"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g. Send Welcome Email"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Action</label>
        {loading ? (
          <p className="form-loading">Loading actions...</p>
        ) : (
          <select
            className="form-select"
            value={data.actionId}
            onChange={(e) => handleActionChange(e.target.value)}
          >
            <option value="">Choose an action...</option>
            {automations.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Dynamic params based on the selected action */}
      {selectedAction && selectedAction.params.length > 0 && (
        <div className="form-group">
          <label className="form-label form-label--section">Action Parameters</label>
          {selectedAction.params.map((param) => (
            <div key={param} className="form-group form-group--nested">
              <label className="form-label">{param}</label>
              <input
                className="form-input"
                value={data.actionParams[param] || ''}
                onChange={(e) => handleParamChange(param, e.target.value)}
                placeholder={`Enter ${param}...`}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
