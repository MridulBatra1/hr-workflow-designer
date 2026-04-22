import type { NodeTypes } from 'reactflow';
import StartNode from './StartNode';
import TaskNode from './TaskNode';
import ApprovalNode from './ApprovalNode';
import AutomatedStepNode from './AutomatedStepNode';
import EndNode from './EndNode';

/**
 * Maps our custom node type keys to their React components.
 * Pass this straight into <ReactFlow nodeTypes={nodeTypes} />.
 */
export const nodeTypes: NodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automatedStep: AutomatedStepNode,
  end: EndNode,
};
