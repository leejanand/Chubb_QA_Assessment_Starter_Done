import { expect } from '@playwright/test';
import { test, login, getCsrfHeaders, validateSchema } from './fixtures/api-fixtures';
import {
  problemDetailSchema,
  userResponseSchema,
  claimResponseSchema,
  claimArraySchema,
} from './schemas/api-schemas';

test.describe('Claims API - workbook traceability', () => {

  test('TC-API-03 - Login valid request', async ({ api }) => {
    test.skip(!process.env.TEST_CLAIMANT_EMAIL || !process.env.TEST_CLAIMANT_PASSWORD, 'Claimant credentials unavailable');
    const response = await login(
      api,
      process.env.TEST_CLAIMANT_EMAIL!,
      process.env.TEST_CLAIMANT_PASSWORD!,
    );
    expect(response.status()).toBe(200);
    const body = await response.json();
    validateSchema(userResponseSchema, body, 'UserResponse');
  });

  test('TC-API-04 - Login invalid credentials', async ({ api }) => {
    const response = await login(api, 'invalid-user@example.com', 'IncorrectPass123');
    expect(response.status()).toBe(401);
    validateSchema(problemDetailSchema, await response.json(), 'ProblemDetail');
  });

  test('TC-API-05 - Refresh valid token', async ({ api }) => {
    test.skip(!process.env.TEST_CLAIMANT_EMAIL || !process.env.TEST_CLAIMANT_PASSWORD, 'Claimant credentials unavailable');
    const loginResponse = await login(api, process.env.TEST_CLAIMANT_EMAIL!, process.env.TEST_CLAIMANT_PASSWORD!);
    expect(loginResponse.status()).toBe(200);
    const response = await api.post('/api/auth/refresh');
    expect([204, 401]).toContain(response.status());
  });

  test('TC-API-06 - Refresh invalid or missing token', async ({ api }) => {
    const response = await api.post('/api/auth/refresh');
    expect(response.status()).toBe(401);
  });

  test('TC-API-07 - Logout authenticated', async ({ api }) => {
    test.skip(!process.env.TEST_CLAIMANT_EMAIL || !process.env.TEST_CLAIMANT_PASSWORD, 'Claimant credentials unavailable');
    const loginResponse = await login(api, process.env.TEST_CLAIMANT_EMAIL!, process.env.TEST_CLAIMANT_PASSWORD!);
    expect(loginResponse.status()).toBe(200);
    const csrfHeaders = await getCsrfHeaders(api);
    const response = await api.post('/api/auth/logout', { headers: csrfHeaders });
    expect(response.status()).toBe(204);
  });

  test('TC-API-08 - Submit claim valid', async ({ api }) => {
    test.skip(!process.env.TEST_CLAIMANT_EMAIL || !process.env.TEST_CLAIMANT_PASSWORD, 'Claimant credentials unavailable');
    const loginResponse = await login(api, process.env.TEST_CLAIMANT_EMAIL!, process.env.TEST_CLAIMANT_PASSWORD!);
    expect(loginResponse.status()).toBe(200);
    const csrfHeaders = await getCsrfHeaders(api);
    const response = await api.post('/api/claims', {
      headers: csrfHeaders,
      data: {
        incidentDate: new Date(Date.now() - 86400000).toISOString().slice(0, 10),
        incidentLocation: '123 Main Street, Springfield',
        description: 'Water damage caused by a burst pipe.',
        claimAmount: 500,
      },
    });
    expect(response.status()).toBe(201);
    const body = await response.json();
    validateSchema(claimResponseSchema, body, 'ClaimResponse');
  });

  test('TC-API-09 - Submit claim unauthenticated', async ({ api }) => {
    const response = await api.post('/api/claims', {
      data: {
        incidentDate: '2026-01-15',
        incidentLocation: '123 Main Street',
        description: 'Water damage from a burst pipe.',
        claimAmount: 500,
      },
    });
    expect([401, 403]).toContain(response.status());
  });

  test('TC-API-10 - Submit claim invalid or missing payload', async ({ api }) => {
    test.skip(!process.env.TEST_CLAIMANT_EMAIL || !process.env.TEST_CLAIMANT_PASSWORD, 'Claimant credentials unavailable');
    const loginResponse = await login(api, process.env.TEST_CLAIMANT_EMAIL!, process.env.TEST_CLAIMANT_PASSWORD!);
    expect(loginResponse.status()).toBe(200);
    const csrfHeaders = await getCsrfHeaders(api);
    const response = await api.post('/api/claims', {
      headers: csrfHeaders,
      data: { incidentDate: '2099-01-01', incidentLocation: '', description: 'short', claimAmount: -1 },
    });
    expect(response.status()).toBe(400);
    validateSchema(problemDetailSchema, await response.json(), 'ProblemDetail');
  });

  test('TC-API-12 - List claims unauthenticated', async ({ api }) => {
    const response = await api.get('/api/claims');
    expect([401, 403]).toContain(response.status());
  });

  test('TC-API-17 - Admin dashboard valid', async ({ api }) => {
    test.skip(!process.env.TEST_ADMIN_EMAIL || !process.env.TEST_ADMIN_PASSWORD, 'Admin credentials unavailable');
    const loginResponse = await login(api, process.env.TEST_ADMIN_EMAIL!, process.env.TEST_ADMIN_PASSWORD!);
    expect(loginResponse.status()).toBe(200);
    const response = await api.get('/api/admin/dashboard/stats');
    expect(response.status()).toBe(200);
  });

  test('TC-API-18 - Admin dashboard bypass cache', async ({ api }) => {
    test.skip(!process.env.TEST_ADMIN_EMAIL || !process.env.TEST_ADMIN_PASSWORD, 'Admin credentials unavailable');
    const loginResponse = await login(api, process.env.TEST_ADMIN_EMAIL!, process.env.TEST_ADMIN_PASSWORD!);
    expect(loginResponse.status()).toBe(200);
    const response = await api.get('/api/admin/dashboard/stats?bypassCache=true');
    expect(response.status()).toBe(200);
  });

  test('TC-API-19 - Admin dashboard claimant denied', async ({ api }) => {
    test.skip(!process.env.TEST_CLAIMANT_EMAIL || !process.env.TEST_CLAIMANT_PASSWORD, 'Claimant credentials unavailable');
    const loginResponse = await login(api, process.env.TEST_CLAIMANT_EMAIL!, process.env.TEST_CLAIMANT_PASSWORD!);
    expect(loginResponse.status()).toBe(200);
    const response = await api.get('/api/admin/dashboard/stats');
    expect(response.status()).toBe(403);
  });

  test('TC-API-22 - Admin lists users', async ({ api }) => {
    test.skip(!process.env.TEST_ADMIN_EMAIL || !process.env.TEST_ADMIN_PASSWORD, 'Admin credentials unavailable');
    const loginResponse = await login(api, process.env.TEST_ADMIN_EMAIL!, process.env.TEST_ADMIN_PASSWORD!);
    expect(loginResponse.status()).toBe(200);
    const response = await api.get('/api/admin/users');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
  });

  test('TC-API-24 - Admin updates status valid', async ({ api }) => {
    test.skip(
      !process.env.TEST_CLAIMANT_EMAIL ||
      !process.env.TEST_CLAIMANT_PASSWORD ||
      !process.env.TEST_ADMIN_EMAIL ||
      !process.env.TEST_ADMIN_PASSWORD,
      'Required claimant or admin credentials unavailable',
    );

    const claimantLogin = await login(
      api,
      process.env.TEST_CLAIMANT_EMAIL!,
      process.env.TEST_CLAIMANT_PASSWORD!,
    );
    expect(claimantLogin.status()).toBe(200);
    const claimantCsrfHeaders = await getCsrfHeaders(api);
    const claimResponse = await api.post('/api/claims', {
      headers: claimantCsrfHeaders,
      data: {
        incidentDate: new Date(Date.now() - 86400000).toISOString().slice(0, 10),
        incidentLocation: '123 Admin Test Street',
        description: 'Claim created for admin status transition testing.',
        claimAmount: 750,
      },
    });
    expect(claimResponse.status()).toBe(201);

    const loginResponse = await login(api, process.env.TEST_ADMIN_EMAIL!, process.env.TEST_ADMIN_PASSWORD!);
    expect(loginResponse.status()).toBe(200);
    const claims = await api.get('/api/admin/claims');
    expect(claims.status()).toBe(200);
    const list = await claims.json();
    expect(Array.isArray(list)).toBe(true);
    const claim = (list as Array<{ claimId?: string; status?: string }>).find(
      (item) => item.status === 'SUBMITTED',
    );
    expect(claim).toBeDefined();
    if (!claim?.claimId) {
      throw new Error('No SUBMITTED claim has a claimId for status update');
    }
    const csrfHeaders = await getCsrfHeaders(api);
    const response = await api.patch(`/api/admin/claims/${claim.claimId}/status`, {
      headers: csrfHeaders,
      data: { newStatus: 'UNDER_REVIEW' },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    validateSchema(claimResponseSchema, body, 'ClaimResponse');
  });

  test('TC-API-26 - Admin operation unauthenticated', async ({ api }) => {
    const response = await api.get('/api/admin/users');
    expect([401, 403]).toContain(response.status());
  });
});
