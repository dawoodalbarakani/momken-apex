export const APPLICATION_SCHEMA_VERSION = 1 as const;

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };

export interface ComponentDefinition {
  id: string;
  type: string;
  version: number;
  properties: Record<string, JsonValue>;
  children?: ComponentDefinition[];
}

export interface PageDefinition {
  id: string;
  name: string;
  path: string;
  components: ComponentDefinition[];
}

export interface ApplicationDefinition {
  schemaVersion: typeof APPLICATION_SCHEMA_VERSION;
  id: string;
  name: string;
  pages: PageDefinition[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isComponent(value: unknown): value is ComponentDefinition {
  if (!isRecord(value)) return false;
  return typeof value.id === 'string'
    && typeof value.type === 'string'
    && typeof value.version === 'number'
    && Number.isInteger(value.version)
    && isRecord(value.properties)
    && (value.children === undefined || (Array.isArray(value.children) && value.children.every(isComponent)));
}

export function isApplicationDefinition(value: unknown): value is ApplicationDefinition {
  if (!isRecord(value)) return false;
  if (value.schemaVersion !== APPLICATION_SCHEMA_VERSION || typeof value.id !== 'string' || typeof value.name !== 'string') return false;
  if (!Array.isArray(value.pages)) return false;
  return value.pages.every((page) => {
    if (!isRecord(page)) return false;
    return typeof page.id === 'string'
      && typeof page.name === 'string'
      && typeof page.path === 'string'
      && Array.isArray(page.components)
      && page.components.every(isComponent);
  });
}
