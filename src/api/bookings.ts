/**
 * Patient and doctor booking HTTP contracts. JSON is snake_case.
 * GET /v1/bookings/:id and POST /v1/bookings/:id/transition.
 */
import { z } from 'zod';
import { visitStageSchema } from './doctor-home.js';
import { patientDoctorOfferSnapshotSchema } from './realtime.js';

const isoTimestampSchema = z.iso.datetime({ offset: true });

export const bookingParamsSchema = z.strictObject({
  id: z.uuid(),
});

export const visitLocationSampleSchema = z.strictObject({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  captured_at: z.iso.datetime({ offset: true }),
  accuracy_m: z.number().min(0).max(100),
});

export const visitLocationSampleRequestSchema = z.strictObject({
  sample: visitLocationSampleSchema,
});

export const doctorLocationSchema = z.strictObject({
  lat: z.number(),
  lng: z.number(),
  sampled_at: z.iso.datetime({ offset: true }),
  accuracy_meters: z.number().nullable(),
});

export const bookingGetResponseSchema = z.object({
  booking_id: z.uuid(),
  request_id: z.uuid(),
  visit_stage: visitStageSchema,
  version: z.number().int().min(1),
  doctor: patientDoctorOfferSnapshotSchema,
  eta_seconds: z.number().int().min(0).nullable(),
  hold_expires_at: isoTimestampSchema.nullable(),
  doctor_location: doctorLocationSchema.nullable().optional(),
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
export type VisitLocationSampleRequest = z.infer<typeof visitLocationSampleRequestSchema>;
export type VisitTransitionRequest = z.infer<typeof visitTransitionRequestSchema>;
export type VisitTransitionResponse = z.infer<typeof visitTransitionResponseSchema>;