import type { DragEvent } from 'react';
import type { NodeType } from '../../types/workflow';
import {
  NODE_TYPE_LABELS,
  NODE_TYPE_COLORS,
  NODE_TYPE_ICONS,
  NODE_TYPE_DESCRIPTIONS,
} from '../../utils/constants';
import './NodePalette.css';

const NODE_LIST: NodeType[] = ['start', 'task', 'approval', 'automatedStep', 'end'];

export default function NodePalette() {
  const onDragStart = (e: DragEvent, nodeType: NodeType) => {
    e.dataTransfer.setData('application/reactflow', nodeType);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="node-palette">
      <div className="node-palette__header">
        <h2 className="node-palette__title">Nodes</h2>
        <p className="node-palette__hint">Drag a node onto the canvas</p>
      </div>

      <div className="node-palette__list">
        {NODE_LIST.map((type) => (
          <div
            key={type}
            className="node-palette__item"
            draggable
            onDragStart={(e) => onDragStart(e, type)}
            style={{ borderLeftColor: NODE_TYPE_COLORS[type] }}
          >
            <span className="node-palette__icon">{NODE_TYPE_ICONS[type]}</span>
            <div className="node-palette__info">
              <span className="node-palette__name">{NODE_TYPE_LABELS[type]}</span>
              <span className="node-palette__desc">{NODE_TYPE_DESCRIPTIONS[type]}</span>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
