import { ajv } from '../fixtures/api-fixtures';

export const problemDetailSchema = ajv.compile({
  type: 'object',
  required: ['status'],
  properties: {
    type: { type: 'string' },
    title: { type: 'string' },
    status: { type: 'integer' },
    detail: { type: 'string' },
    instance: { type: 'string' },
  },
  additionalProperties: true,
});

export const userResponseSchema = ajv.compile({
  type: 'object',
  required: ['userId', 'email', 'name', 'role', 'createdAt'],
  properties: {
    userId: { type: 'string' },
    email: { type: 'string', format: 'email' },
    name: { type: 'string' },
    role: { type: 'string', enum: ['CLAIMANT', 'ADMIN'] },
    createdAt: { type: 'string' },
  },
  additionalProperties: true,
});

export const claimResponseSchema = ajv.compile({
  type: 'object',
  required: ['claimId', 'userId', 'incidentDate', 'description', 'status', 'createdAt', 'updatedAt'],
  properties: {
    claimId: { type: 'string' },
    userId: { type: 'string' },
    incidentDate: { type: 'string' },
    description: { type: 'string' },
    claimAmount: { type: ['number', 'null'] },
    status: { type: 'string' },
    createdAt: { type: 'string' },
    updatedAt: { type: 'string' },
  },
  additionalProperties: true,
});

export const claimArraySchema = ajv.compile({
  type: 'array',
  items: claimResponseSchema.schema as object,
});
