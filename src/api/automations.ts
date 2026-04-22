import type { AutomationAction } from '../types/api';

/**
 * Mock data for available automation actions.
 * In production this would hit a real REST endpoint.
 */
const MOCK_AUTOMATIONS: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'send_slack', label: 'Send Slack Message', params: ['channel', 'message'] },
  { id: 'update_hris', label: 'Update HRIS Record', params: ['employeeId', 'field', 'value'] },
  { id: 'create_ticket', label: 'Create Jira Ticket', params: ['project', 'summary'] },
  { id: 'schedule_meeting', label: 'Schedule Meeting', params: ['attendees', 'duration'] },
];

/** GET /automations — returns available automation actions */
export async function fetchAutomations(): Promise<AutomationAction[]> {
  // simulate network latency
  await new Promise((r) => setTimeout(r, 300));
  return MOCK_AUTOMATIONS;
}

/** Look up a single action by ID */
export function getAutomationById(id: string): AutomationAction | undefined {
  return MOCK_AUTOMATIONS.find((a) => a.id === id);
}
