import React from 'react';
import { HONEYPOT_FIELD } from '../lib/applications';

interface HoneypotFieldProps { id: string; value: string; onChange: (value: string) => void; }

// Off-screen trap for form-filling bots. People never see or reach it:
// it is hidden from screen readers and skipped by the Tab key.
export const HoneypotField: React.FC<HoneypotFieldProps> = ({ id, value, onChange }) => (
  <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', top: 'auto', width: 1, height: 1, overflow: 'hidden' }}>
    <label htmlFor={id}>Reference code</label>
    <input id={id} type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
  </div>
);
