import type { KeyValuePair } from '../../types/workflow';
import './KeyValueEditor.css';

interface Props {
  label: string;
  pairs: KeyValuePair[];
  onChange: (pairs: KeyValuePair[]) => void;
}

/**
 * Reusable key-value pair editor.
 * Used in Start node (metadata) and Task node (custom fields).
 */
export default function KeyValueEditor({ label, pairs, onChange }: Props) {
  const updatePair = (index: number, field: 'key' | 'value', val: string) => {
    const updated = pairs.map((p, i) =>
      i === index ? { ...p, [field]: val } : p,
    );
    onChange(updated);
  };

  const addPair = () => {
    onChange([...pairs, { key: '', value: '' }]);
  };

  const removePair = (index: number) => {
    onChange(pairs.filter((_, i) => i !== index));
  };

  return (
    <div className="kv-editor">
      <div className="kv-editor__header">
        <label className="kv-editor__label">{label}</label>
        <button type="button" className="kv-editor__add" onClick={addPair}>
          + Add
        </button>
      </div>

      {pairs.length === 0 && (
        <p className="kv-editor__empty">No entries yet</p>
      )}

      {pairs.map((pair, i) => (
        <div key={i} className="kv-editor__row">
          <input
            className="kv-editor__input"
            placeholder="Key"
            value={pair.key}
            onChange={(e) => updatePair(i, 'key', e.target.value)}
          />
          <input
            className="kv-editor__input"
            placeholder="Value"
            value={pair.value}
            onChange={(e) => updatePair(i, 'value', e.target.value)}
          />
          <button
            type="button"
            className="kv-editor__remove"
            onClick={() => removePair(i)}
            title="Remove"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
