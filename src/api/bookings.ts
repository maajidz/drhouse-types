/**
 * Patient and doctor booking HTTP contracts. JSON is snake_case.
 * GET /v1/bookings/:id and POST /v1/bookings/:id/transition.
 */
import { z } from 'zod';
import { visitStageSchema } from './doctor-home.js';
import { patientDoctorOfferSnapshotSchema } from './realtime.js';

export { doctorLocationSchema, type DoctorLocation } from './visit-location-stream.js';

const isoTimestampSchema = z.iso.datetime({ offset: true });

export const bookingParamsSchema = z.strictObject({
  id: z.uuid(),
});

export const bookingGetResponseSchema = z.object({
  booking_id: z.uuid(),
  request_id: z.uuid(),
  visit_stage: visitStageSchema,
  version: z.number().int().min(1),
  doctor: patientDoctorOfferSnapshotSchema,
  eta_seconds: z.number().int().min(0).nullable(),
  hold_expires_at: isoTimestampSchema.nullable(),
});

/** Server validates edges; clients send desired terminal stage for allowed transitions only. */
export const visitTransitionRequestSchema = z.strictObject({
  expected_version: z.number().int().min(1),
  next_stage: visitStageSchema,
});

export const visitTransitionResponseSchema = z.object({
  booking_id: z.uuid(),
  visit_stage: visitStageSchema,
  version: z.number().int().min(1),
});

export type BookingGetResponse = z.infer<typeof bookingGetResponseSchema>;
export type VisitTransitionRequest = z.infer<typeof visitTransitionRequestSchema>;
export type VisitTransitionResponse = z.infer<typeof visitTransitionResponseSchema>;