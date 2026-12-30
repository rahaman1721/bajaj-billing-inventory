import fs from 'node:fs';
import path from 'node:path';

const SPEC_PATH = path.resolve(import.meta.dirname, '..', 'specs', 'gst-invoicing-state-machine.json');

export function loadBillingStateMachine() {
  return JSON.parse(fs.readFileSync(SPEC_PATH, 'utf8'));
}

export function assertValidInvoiceTransition(fromState, toState) {
  const spec = loadBillingStateMachine();
  const allowed = spec.transitions[fromState];
  if (!allowed) {
    throw new Error(`Unknown invoice state "${fromState}".`);
  }
  if (!allowed.includes(toState)) {
    throw new Error(`Illegal invoice transition: ${fromState} -> ${toState}.`);
  }
  return true;
}
