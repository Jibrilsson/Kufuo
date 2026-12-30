import { createContext, useContext } from 'react';
import { accountsEnabled, inquiriesEnabled } from '../access';

const configured = {messages:false,hiring:false,applications:false,inquiries:false};
export const IntakeContext = createContext(configured);
export const useIntake = () => useContext(IntakeContext);

export function useJoin() {
  const { applications,hiring } = useIntake();
  if (accountsEnabled || hiring) return ['Join as an expert', '/signup'];
  return applications ? ['Join as an expert', '/apply'] : ['How it works', '/experts/how-it-works'];
}

export async function submitIntake(endpoint, details) {
  const response = await fetch(endpoint, {
    method:'POST', headers:{'Content-Type':'application/json'},
    body:JSON.stringify(details), signal:AbortSignal.timeout(12000),
  });
  if (response.status !== 201 || (await response.json()).received !== true) throw new Error('Receipt not confirmed');
}
