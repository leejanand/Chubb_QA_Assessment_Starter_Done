import { randomUUID } from 'node:crypto';

export interface ClaimTestData {
  location: string;
  description: string;
  amount: string;
  incidentDate: string;
}

export function dateOffsetByDays(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createClaimTestData(
  overrides: Partial<ClaimTestData> = {},
): ClaimTestData {
  const unique = randomUUID().slice(0, 8);
  return {
    location: `123 Main Street, Springfield test ${unique}`,
    description: `Water damage incident ${unique} in the basement.`,
    amount: '500',
    incidentDate: dateOffsetByDays(-1),
    ...overrides,
  };
}

export function createUniqueSignupEmail(prefix = 'qa'): string {
  return `${prefix}-${randomUUID()}@example.com`;
}
