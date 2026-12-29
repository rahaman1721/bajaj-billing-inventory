import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

describe('Bajaj Billing Tokens & GST State Machine Integrity', () => {
  it('validates design token palette and hex format', () => {
    const tokens = JSON.parse(fs.readFileSync(path.join(root, 'tokens', 'design-tokens.json'), 'utf8'));
    assert.ok(tokens.product && Object.keys(tokens.color).length >= 6);
    for (const [key, hex] of Object.entries(tokens.color)) {
      assert.match(String(hex), /^#[0-9A-Fa-f]{6}$/, `Invalid hex token for ${key}`);
    }
  });

  it('validates GST invoice state transitions and terminal invariants', () => {
    const spec = JSON.parse(fs.readFileSync(path.join(root, 'specs', 'gst-invoicing-state-machine.json'), 'utf8'));
    assert.ok(spec.transitions[spec.initialState], 'Initial state missing from transitions');
    for (const [state, nextStates] of Object.entries(spec.transitions)) {
      for (const target of nextStates) {
        assert.ok(Object.hasOwn(spec.transitions, target), `Unknown target state ${target} from ${state}`);
      }
    }
    assert.deepEqual(spec.gstRatesPercent, [0, 5, 12, 18, 28]);
    assert.ok(fs.existsSync(path.join(root, 'SECURITY.md')));
    assert.ok(fs.existsSync(path.join(root, 'PRIVACY.md')));
  });
});
