/**
 * Realtime dispatch HTTP contracts. JSON is snake_case.
 * POST /internal/v1/notifications/batch accepts event_id, doctor_id,
 * schema_version, request_id, distance_m, expires_at, and kind.
 * kind is "offer" or "offer_ended".
 * The offer card is schema_version, request_id, distance_m, and expires_at.
 * It must not grow a name, phone, address, or clinical field.
 */
import { z } from 'zod';
import { doctorRadiusKmSchema, visitStageSchema } from './doctor-home.js';

const isoTimestampSchema = z.iso.datetime({ offset: true });

export const realtimeSessionAudienceSchema = z.enum(['location', 'notification']);

export const doctorLocationSessionResponseSchema = z.object({
  token: z.string().min(1),
  token_type: z.literal('bearer'),
  audience: z.literal('location'),
  purpose: z.literal('location_ingest'),
  expires_at: isoTimestampSchema,
  expires_in: z.number().int().positive(),
});

const locationIngestJwtSharedClaimsSchema = z.object({
  /** `doctors.id` — never a GoTrue user id. */
  sub: z.uuid(),
  aud: z.literal('location'),
  purpose: z.literal('location_ingest'),
  iat: z.number().int(),
  exp: z.number().int(),
});

/**
 * HS256 payload minted by the backend for `POST /v1/location` (Rust location-service).
 * Extensions beyond the standard realtime session:
 * - `ingest_mode`: `matching` updates doctor_presence GEO; `visit` routes to visit Redis only.
 * - `visit_booking_id`: required when `ingest_mode` is `visit`; omitted for matching.
 */
export const locationIngestJwtClaimsSchema = z.discriminatedUnion('ingest_mode', [
  locationIngestJwtSharedClaimsSchema
    .extend({
      ingest_mode: z.literal('matching'),
    })
    .strict(),
  locationIngestJwtSharedClaimsSchema
    .extend({
      ingest_mode: z.literal('visit'),
      visit_booking_id: z.uuid(),
    })
    .strict(),
]);

export const doctorNotificationSessionResponseSchema = z.object({
  token: z.string().min(1),
  token_type: z.literal('bearer'),
  audience: z.literal('notification'),
  purpose: z.literal('notification_stream'),
  expires_at: isoTimestampSchema,
  expires_in: z.number().int().positive(),
});

/** One sample posted to the location service. The doctor id comes from the location-session token. */
export const locationIngestSampleSchema = z.strictObject({
  lat: z.number().finite().gte(-90).lte(90),
  lng: z.number().finite().gte(-180).lte(180),
  captured_at: isoTimestampSchema,
  accuracy_m: z.number().finite().positive().lte(100),
});

export const locationIngestBatchSchema = z.array(locationIngestSampleSchema).min(1).max(20);

/** Coarse presence write from the location service. The precise point is not stored. */
export const presenceSnapshotRequestSchema = z.strictObject({
  doctor_id: z.uuid(),
  lat: z.number().finite().gte(-90).lte(90),
  lng: z.number().finite().gte(-180).lte(180),
  captured_at: isoTimestampSchema,
});

export const presenceSnapshotResponseSchema = z.object({
  doctor_id: z.uuid(),
  applied: z.boolean(),
  h3_res7: z
    .string()
    .regex(/^[0-9a-f]{15}$/)
    .nullable(),
  location_updated_at: isoTimestampSchema.nullable(),
  effective_available: z.boolean(),
});

export const notificationEntityDataSchema = z.strictObject({
  schema_version: z.literal(1),
  request_id: z.uuid(),
  distance_m: z.number().int().min(0),
  expires_at: isoTimestampSchema,
});

export const locationNearbyQuerySchema = z.strictObject({
  lat: z.coerce.number().finite().gte(-90).lte(90),
  lng: z.coerce.number().finite().gte(-180).lte(180),
  radius_m: z.coerce.number().int().positive().max(18_000),
  /** The location service returns at most this many doctors. */
  limit: z.coerce.number().int().min(1).max(50),
});

export const locationNearbyDoctorSchema = z.object({
  doctor_id: z.uuid(),
  distance_m: z.number().int().min(0),
});

export const locationNearbyResponseSchema = z.object({
  doctors: z.array(locationNearbyDoctorSchema),
});

export const notificationBatchKindSchema = z.enum(['offer', 'offer_ended']);

export const notificationBatchItemSchema = z.strictObject({
  event_id: z.uuid(),
  doctor_id: z.uuid(),
  schema_version: z.literal(1),
  request_id: z.uuid(),
  distance_m: z.number().int().min(0),
  expires_at: isoTimestampSchema,
  kind: notificationBatchKindSchema,
});

export const notificationBatchRequestSchema = z.strictObject({
  notifications: z.array(notificationBatchItemSchema).max(32),
});

export const notificationBatchResultSchema = z.object({
  event_id: z.uuid(),
  doctor_id: z.uuid(),
  status: z.enum(['published', 'duplicate', 'rejected']),
  error: z.string().min(1).max(64).optional(),
});

export const notificationBatchResponseSchema = z.object({
  results: z.array(notificationBatchResultSchema),
});

export const doctorOfferEventPayloadSchema = z.strictObject({
  request_id: z.uuid(),
  doctor_id: z.uuid(),
  distance_m: z.number().int().min(0),
  expires_at: isoTimestampSchema,
  request_version: z.number().int().min(1),
  candidate_version: z.number().int().min(1),
});

export const matchingRequestStatusSchema = z.enum([
  'searching',
  'offer_presented',
  'confirmed',
  'cancelled',
  'expired',
  'no_doctors_available',
]);

export const matchingRequestParamsSchema = z.strictObject({
  id: z.uuid(),
});

/** Patient-visible doctor card on GET matching request. No address or phone. */
export const patientDoctorOfferSnapshotSchema = z.object({
  doctor_id: z.uuid(),
  display_name: z.string().min(1).max(120),
  credentials_label: z.string().min(1).max(80),
  distance_m: z.number().int().min(0),
});

export const matchingRequestGetResponseSchema = z.object({
  request_id: z.uuid(),
  status: matchingRequestStatusSchema,
  radius_km: doctorRadiusKmSchema,
  /** Active patient-visible hold deadline. Null when no hold is active. */
  hold_expires_at: isoTimestampSchema.nullable(),
  version: z.number().int().min(1),
  booking_id: z.uuid().nullable(),
  hold_extension_used: z.boolean(),
  offer: patientDoctorOfferSnapshotSchema.nullable(),
});

export const candidateStateSchema = z.enum([
  'not_seen',
  'offered_to_doctor',
  'declined',
  'accepted_backup',
  'held_for_patient',
  'invalidated',
  'confirmed',
]);

export const doctorIncomingParamsSchema = z.strictObject({
  requestId: z.uuid(),
});

/**
 * Popup card. `candidate_version` is the `expected_version` for accept and decline.
 * Rough area is locality or city only.
 */
export const doctorIncomingDetailSchema = z.object({
  request_id: z.uuid(),
  request_status: matchingRequestStatusSchema,
  candidate_state: candidateStateSchema.nullable(),
  distance_m: z.number().int().min(0),
  radius_km: doctorRadiusKmSchema,
  female_doctor_only: z.boolean(),
  rough_area: z.string().min(1).max(120).nullable(),
  candidate_version: z.number().int().min(0),
  hold_expires_at: isoTimestampSchema.nullable(),
  /** Set when the patient has confirmed and a booking row exists for this request. */
  booking_id: z.uuid().nullable(),
});

export const doctorIncomingActionRequestSchema = z.strictObject({
  expected_version: z.number().int().min(1),
});

export const doctorIncomingHoldSchema = z.object({
  hold_id: z.uuid(),
  status: z.enum(['active', 'extended']),
  expires_at: isoTimestampSchema,
});

export const doctorIncomingAcceptResponseSchema = z.object({
  request_id: z.uuid(),
  outcome: z.enum(['held_for_patient', 'accepted_backup']),
  candidate_state: z.enum(['held_for_patient', 'accepted_backup']),
  request_status: z.enum(['searching', 'offer_presented']),
  request_version: z.number().int().min(1),
  candidate_version: z.number().int().min(1),
  hold: doctorIncomingHoldSchema.nullable(),
});

export const doctorIncomingDeclineResponseSchema = z.object({
  request_id: z.uuid(),
  candidate_state: z.literal('declined'),
  request_status: matchingRequestStatusSchema,
  candidate_version: z.number().int().min(1),
  /** True only while the request is still searching, so the worker may fill the position. */
  slot_freed: z.boolean(),
});

/**
 * Android notification channel for visit-request wake-ups.
 * `app.json` expo-notifications `defaultChannel` uses this same id.
 */
export const DOCTOR_ANDROID_PUSH_CHANNEL_ID = 'visit-requests';

/** FCM `data` for a doctor wake-up. No name, phone, address, or clinical text. */
export const doctorPushDataSchema = z.strictObject({
  notification_id: z.uuid(),
  request_id: z.uuid(),
  kind: z.enum(['offer', 'visit_stage']).optional(),
  booking_id: z.uuid().optional(),
  visit_stage: visitStageSchema.optional(),
});

const doctorPushTokenSchema = z
  .string()
  .trim()
  .min(32)
  .max(4096)
  .regex(/^[\x21-\x7E]+$/);

/** Android only. Repeating the same token is an upsert, not a second row. */
export const doctorDeviceRegisterRequestSchema = z.strictObject({
  platform: z.literal('android'),
  push_token: doctorPushTokenSchema,
});

export const doctorDeviceRegisterResponseSchema = z.object({
  device_id: z.uuid(),
  platform: z.literal('android'),
});

export const doctorDeviceRevokeRequestSchema = doctorDeviceRegisterRequestSchema;

export const doctorDeviceRevokeResponseSchema = z.object({
  revoked: z.boolean(),
});

export type DoctorLocationSessionResponse = z.infer<typeof doctorLocationSessionResponseSchema>;
export type LocationIngestJwtClaims = z.infer<typeof locationIngestJwtClaimsSchema>;
export type DoctorNotificationSessionResponse = z.infer<
  typeof doctorNotificationSessionResponseSchema
>;
export type LocationIngestSample = z.infer<typeof locationIngestSampleSchema>;
export type LocationIngestBatch = z.infer<typeof locationIngestBatchSchema>;
export type PresenceSnapshotRequest = z.infer<typeof presenceSnapshotRequestSchema>;
export type PresenceSnapshotResponse = z.infer<typeof presenceSnapshotResponseSchema>;
export type NotificationEntityData = z.infer<typeof notificationEntityDataSchema>;
export type LocationNearbyQuery = z.infer<typeof locationNearbyQuerySchema>;
export type LocationNearbyResponse = z.infer<typeof locationNearbyResponseSchema>;
export type NotificationBatchRequest = z.infer<typeof notificationBatchRequestSchema>;
export type NotificationBatchResponse = z.infer<typeof notificationBatchResponseSchema>;
export type NotificationBatchResult = z.infer<typeof notificationBatchResultSchema>;
export type DoctorOfferEventPayload = z.infer<typeof doctorOfferEventPayloadSchema>;
export type MatchingRequestStatus = z.infer<typeof matchingRequestStatusSchema>;
export type PatientDoctorOfferSnapshot = z.infer<typeof patientDoctorOfferSnapshotSchema>;
export type MatchingRequestGetResponse = z.infer<typeof matchingRequestGetResponseSchema>;
export type DoctorIncomingDetail = z.infer<typeof doctorIncomingDetailSchema>;
export type DoctorIncomingActionRequest = z.infer<typeof doctorIncomingActionRequestSchema>;
export type DoctorIncomingAcceptResponse = z.infer<typeof doctorIncomingAcceptResponseSchema>;
export type DoctorIncomingDeclineResponse = z.infer<typeof doctorIncomingDeclineResponseSchema>;
export type DoctorPushData = z.infer<typeof doctorPushDataSchema>;
export type DoctorDeviceRegisterRequest = z.infer<typeof doctorDeviceRegisterRequestSchema>;
export type DoctorDeviceRegisterResponse = z.infer<typeof doctorDeviceRegisterResponseSchema>;
export type DoctorDeviceRevokeRequest = z.infer<typeof doctorDeviceRevokeRequestSchema>;
export type DoctorDeviceRevokeResponse = z.infer<typeof doctorDeviceRevokeResponseSchema>;
