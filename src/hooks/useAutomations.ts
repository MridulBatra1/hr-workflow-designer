import { useState, useEffect } from 'react';
import { fetchAutomations } from '../api';
import type { AutomationAction } from '../types/api';

/**
 * Fetches the list of available automation actions on mount.
 * Caches the result so we only call the mock API once.
 */
export function useAutomations() {
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchAutomations().then((data) => {
      if (!cancelled) {
        setAutomations(data);
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, []);

  return { automations, loading };
}
