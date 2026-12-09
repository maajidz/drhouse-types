/**
 * Patient offer mutations on a matching request. JSON is snake_case.
 * POST /v1/matching-requests/:id/offer/confirm, .../offer/extend, .../offer/decline.
 * Send `Idempotency-Key` on all three routes.
 */
import { z } from 'zod';

import { patientDoctorOfferSnapshotSchema } from './realtime.js';

const isoTimestampSchema = z.iso.datetime({ offset: true });

export const matchingRequestOfferMutationRequestSchema = z.strictObject({
  expected_version: z.number().int().min(1),
});

export const matchingRequestConfirmResponseSchema = z.object({
  request_id: z.uuid(),
  status: z.literal('confirmed'),
  booking_id: z.uuid(),
  version: z.number().int().min(1),
});

export const matchingRequestExtendHoldResponseSchema = z.object({
  request_id: z.uuid(),
  status: z.literal('offer_presented'),
  hold_expires_at: isoTimestampSchema,
  version: z.number().int().min(1),
  extension_used: z.literal(true),
});

export const matchingRequestDeclineOfferOutcomeSchema = z.enum([
  'promoted_backup',
  'resumed_search',
]);

export const matchingRequestDeclineOfferResponseSchema = z.object({
  request_id: z.uuid(),
  status: z.enum(['offer_presented', 'searching']),
  version: z.number().int().min(1),
  hold_expires_at: isoTimestampSchema.nullable(),
  hold_extension_used: z.boolean(),
  offer: patientDoctorOfferSnapshotSchema.nullable(),
  outcome: matchingRequestDeclineOfferOutcomeSchema,
});

export type MatchingRequestOfferMutationRequest = z.infer<
  typeof matchingRequestOfferMutationRequestSchema
>;
export type MatchingRequestConfirmResponse = z.infer<
  typeof matchingRequestConfirmResponseSchema
>;
export type MatchingRequestExtendHoldResponse = z.infer<
  typeof matchingRequestExtendHoldResponseSchema
>;
export type MatchingRequestDeclineOfferOutcome = z.infer<
  typeof matchingRequestDeclineOfferOutcomeSchema
>;
export type MatchingRequestDeclineOfferResponse = z.infer<
  typeof matchingRequestDeclineOfferResponseSchema
>;