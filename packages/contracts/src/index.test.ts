import { describe, expect, it } from 'vitest';
import { APPLICATION_SCHEMA_VERSION, isApplicationDefinition } from './index';

const validApplication = {
  schemaVersion: APPLICATION_SCHEMA_VERSION,
  id: 'app-1',
  name: 'Assets',
  pages: [{
    id: 'page-1',
    name: 'Dashboard',
    path: '/',
    components: [{ id: 'component-1', type: 'text', version: 1, properties: { value: 'Hello' } }],
  }],
};

describe('isApplicationDefinition', () => {
  it('accepts a valid versioned application document', () => {
    expect(isApplicationDefinition(validApplication)).toBe(true);
  });

  it('rejects unsupported metadata schema versions', () => {
    expect(isApplicationDefinition({ ...validApplication, schemaVersion: 999 })).toBe(false);
  });

  it('rejects pages with malformed component definitions', () => {
    const malformed = {
      ...validApplication,
      pages: [{ ...validApplication.pages[0], components: [{ id: 'x', type: 'text' }] }],
    };
    expect(isApplicationDefinition(malformed)).toBe(false);
  });

  it('rejects non-object input', () => {
    expect(isApplicationDefinition(null)).toBe(false);
    expect(isApplicationDefinition('application')).toBe(false);
  });
});
