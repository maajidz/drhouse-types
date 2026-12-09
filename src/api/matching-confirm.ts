/**
 * Patient offer mutations on a matching request. JSON is snake_case.
 * POST /v1/matching-requests/:id/offer/confirm and .../offer/extend.
 * Send `Idempotency-Key` on both routes.
 */
import { z } from 'zod';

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

export type MatchingRequestOfferMutationRequest = z.infer<
  typeof matchingRequestOfferMutationRequestSchema
>;
export type MatchingRequestConfirmResponse = z.infer<
  typeof matchingRequestConfirmResponseSchema
>;
export type MatchingRequestExtendHoldResponse = z.infer<
  typeof matchingRequestExtendHoldResponseSchema
>;