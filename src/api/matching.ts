/**
 * Visit matching HTTP contracts. JSON is snake_case.
 * Send `Idempotency-Key` on POST /v1/matching-requests.
 */
import { z } from 'zod';
import { patientSexSchema } from './auth.js';

const visitAddressSchema = z.strictObject({
  lat: z.number().finite().gte(-90).lte(90),
  lng: z.number().finite().gte(-180).lte(180),
  label: z.string().trim().min(1).max(200),
});

const caregiverNameSchema = z.string().trim().min(1).max(200);

/** Inline patient for "booking for someone else". Age or date of birth, not neither. */
export const caregiverPatientSchema = z.union([
  z.strictObject({
    full_name: caregiverNameSchema,
    sex: patientSexSchema,
    date_of_birth: z.iso.date(),
    age_years: z.number().int().min(0).max(120).optional(),
  }),
  z.strictObject({
    full_name: caregiverNameSchema,
    sex: patientSexSchema,
    date_of_birth: z.iso.date().optional(),
    age_years: z.number().int().min(0).max(120),
  }),
]);

export const matchingRequestCreateRequestSchema = z.union([
  z.strictObject({
    patient_id: z.uuid(),
    visit_address: visitAddressSchema,
    female_only: z.boolean(),
  }),
  z.strictObject({
    patient: caregiverPatientSchema,
    visit_address: visitAddressSchema,
    female_only: z.boolean(),
  }),
]);

export const matchingRequestCreateResponseSchema = z.object({
  request_id: z.uuid(),
  status: z.literal('searching'),
  radius_km: z.literal(7),
  dispatched_count: z.number().int().min(0),
});

export const matchingRequestCancelResponseSchema = z.object({
  request_id: z.uuid(),
  status: z.literal('cancelled'),
});

const limitSchema = z.preprocess(
  (value) => (value === undefined || value === '' ? undefined : value),
  z.coerce.number().int().min(1).max(50).default(20),
);

const cursorSchema = z.preprocess(
  (value) => (value === undefined || value === '' ? undefined : value),
  z.string().trim().min(1).max(512).optional(),
);

export const doctorIncomingQuerySchema = z.strictObject({
  limit: limitSchema,
  cursor: cursorSchema,
});

const matchingRadiusKmSchema = z.union([
  z.literal(3),
  z.literal(5),
  z.literal(7),
  z.literal(10),
  z.literal(13),
  z.literal(16),
  z.literal(18),
]);

/** Statuses `GET /v1/doctors/incoming` can return. A hold moves the request to `offer_presented`. */
export const doctorIncomingListStatusSchema = z.enum(['searching', 'offer_presented']);

export const doctorIncomingItemSchema = z.object({
  request_id: z.uuid(),
  status: doctorIncomingListStatusSchema,
  distance_m: z.number().int().min(0),
  female_doctor_only: z.boolean(),
  radius_km: matchingRadiusKmSchema,
  dispatched_at: z.iso.datetime({ offset: true }),
});

export const doctorIncomingResponseSchema = z.object({
  items: z.array(doctorIncomingItemSchema),
  next_cursor: z.string().nullable(),
});

export type CaregiverPatient = z.infer<typeof caregiverPatientSchema>;
export type MatchingRequestCreateRequest = z.infer<typeof matchingRequestCreateRequestSchema>;
export type MatchingRequestCreateResponse = z.infer<typeof matchingRequestCreateResponseSchema>;
export type MatchingRequestCancelResponse = z.infer<typeof matchingRequestCancelResponseSchema>;
export type DoctorIncomingQuery = z.infer<typeof doctorIncomingQuerySchema>;
export type DoctorIncomingItem = z.infer<typeof doctorIncomingItemSchema>;
export type DoctorIncomingResponse = z.infer<typeof doctorIncomingResponseSchema>;
