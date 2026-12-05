import { test as base } from '@playwright/test';
import type { APIRequestContext } from '@playwright/test';
import Ajv, { type ValidateFunction } from 'ajv';

export const apiBase =
  process.env.BFF_API_BASE_URL ?? 'http://localhost:8090';

export const ajv = new Ajv({ allErrors: true, strict: false });

export const test = base.extend<{
  api: APIRequestContext;
}>({
  api: async ({ playwright }, use) => {
    const context = await playwright.request.newContext({
      baseURL: apiBase,
      extraHTTPHeaders: { 'Content-Type': 'application/json' },
    });
    await use(context);
    await context.dispose();
  },
});

export function validateSchema(
  validator: ValidateFunction,
  value: unknown,
  responseDescription: string,
) {
  if (!validator(value)) {
    throw new Error(
      `${responseDescription} schema validation failed: ${JSON.stringify(validator.errors)}`,
    );
  }
}

export async function login(
  api: APIRequestContext,
  email: string,
  password: string,
) {
  return api.post('/api/auth/login', {
    data: { email, password },
  });
}

export async function getCsrfHeaders(api: APIRequestContext) {
  const response = await api.get('/api/auth/csrf');
  if (!response.ok()) {
    throw new Error(`Failed to obtain CSRF token: HTTP ${response.status()}`);
  }
  const body = await response.json();
  return { [body.headerName]: body.token };
}
