import { useState } from 'react';
import { useWorkflowContext } from '../../context/WorkflowContext';
import { validateWorkflow, type ValidationError } from '../../utils/validation';
import { serializeWorkflow, downloadJson } from '../../utils/serialization';
import { simulateWorkflow } from '../../api';
import type { SimulationResult } from '../../types/api';
import { NODE_TYPE_COLORS } from '../../utils/constants';
import './SandboxPanel.css';

export default function SandboxPanel() {
  const { nodes, edges } = useWorkflowContext();

  const [isOpen, setIsOpen] = useState(false);
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
  const [simResult, setSimResult] = useState<SimulationResult | null>(null);
  const [simulating, setSimulating] = useState(false);

  const handleValidate = () => {
    const errors = validateWorkflow(nodes, edges);
    setValidationErrors(errors);
    setSimResult(null);
    return errors;
  };

  const handleSimulate = async () => {
    const errors = handleValidate();
    const criticalErrors = errors.filter((e) => e.severity === 'error');
    if (criticalErrors.length > 0) return;

    setSimulating(true);
    try {
      const workflow = serializeWorkflow(nodes, edges);
      const result = await simulateWorkflow(workflow);
      setSimResult(result);
    } catch {
      setSimResult({ success: false, steps: [], errors: ['Simulation failed unexpectedly'], totalDuration: 0 });
    } finally {
      setSimulating(false);
    }
  };

  const handleExport = () => {
    const workflow = serializeWorkflow(nodes, edges);
    downloadJson(workflow, 'workflow.json');
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        // For simplicity, just log it — in a real app we'd deserialize and load it
        console.log('Imported workflow:', data);
        alert('Workflow imported! Check the console for details.\n(Full import is a bonus feature)');
      } catch {
        alert('Invalid JSON file');
      }
    };
    input.click();
  };

  if (!isOpen) {
    return (
      <div className="sandbox-bar">
        <div className="sandbox-bar__left">
          <span className="sandbox-bar__count">
            {nodes.length} node{nodes.length !== 1 ? 's' : ''} · {edges.length} edge{edges.length !== 1 ? 's' : ''}
          </span>
        </div>
        <div className="sandbox-bar__actions">
          <button className="sandbox-btn sandbox-btn--ghost" onClick={handleExport} title="Export workflow JSON">
            📥 Export
          </button>
          <button className="sandbox-btn sandbox-btn--ghost" onClick={handleImport} title="Import workflow JSON">
            📤 Import
          </button>
          <button className="sandbox-btn sandbox-btn--primary" onClick={() => setIsOpen(true)}>
            🧪 Test Workflow
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="sandbox-panel">
      <div className="sandbox-panel__header">
        <h3 className="sandbox-panel__title">🧪 Workflow Sandbox</h3>
        <button className="sandbox-panel__close" onClick={() => setIsOpen(false)}>×</button>
      </div>

      <div className="sandbox-panel__body">
        <div className="sandbox-panel__controls">
          <button
            className="sandbox-btn sandbox-btn--outline"
            onClick={handleValidate}
          >
            ✓ Validate
          </button>
          <button
            className="sandbox-btn sandbox-btn--primary"
            onClick={handleSimulate}
            disabled={simulating}
          >
            {simulating ? '⏳ Running...' : '▶ Simulate'}
          </button>
          <button className="sandbox-btn sandbox-btn--ghost" onClick={handleExport}>
            📥 Export JSON
          </button>
        </div>

        {/* Validation errors */}
        {validationErrors.length > 0 && (
          <div className="sandbox-section">
            <h4 className="sandbox-section__title">Validation Results</h4>
            <ul className="sandbox-errors">
              {validationErrors.map((err, i) => (
                <li key={i} className={`sandbox-error sandbox-error--${err.severity}`}>
                  <span className="sandbox-error__icon">
                    {err.severity === 'error' ? '❌' : '⚠️'}
                  </span>
                  <span>{err.message}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {validationErrors.length === 0 && validationErrors !== null && nodes.length > 0 && (
          <div className="sandbox-section">
            <p className="sandbox-success">✅ Workflow structure is valid!</p>
          </div>
        )}

        {/* Simulation result */}
        {simResult && (
          <div className="sandbox-section">
            <h4 className="sandbox-section__title">
              Simulation {simResult.success ? '✅ Passed' : '❌ Failed'}
              <span className="sandbox-section__duration">
                {simResult.totalDuration}ms
              </span>
            </h4>

            {simResult.errors.length > 0 && (
              <ul className="sandbox-errors">
                {simResult.errors.map((err, i) => (
                  <li key={i} className="sandbox-error sandbox-error--error">
                    <span className="sandbox-error__icon">❌</span>
                    <span>{err}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="sandbox-timeline">
              {simResult.steps.map((step, i) => (
                <div key={i} className="sandbox-step">
                  <div
                    className="sandbox-step__dot"
                    style={{
                      background: step.status === 'completed'
                        ? (NODE_TYPE_COLORS[step.nodeType as keyof typeof NODE_TYPE_COLORS] || '#666')
                        : step.status === 'skipped' ? '#666' : 'var(--error)',
                    }}
                  />
                  <div className="sandbox-step__content">
                    <div className="sandbox-step__header">
                      <span className="sandbox-step__name">{step.nodeName}</span>
                      <span className="sandbox-step__type">{step.nodeType}</span>
                    </div>
                    <p className="sandbox-step__message">{step.message}</p>
                    {step.duration > 0 && (
                      <span className="sandbox-step__duration">{step.duration}ms</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
