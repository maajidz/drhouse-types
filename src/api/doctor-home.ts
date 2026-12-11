/**
 * Doctor home HTTP contracts: OTP aliases, preferences, presence, dashboard, consultations.
 * JSON is snake_case. Mutations that change preferences send Idempotency-Key and expected_version.
 */
import { z } from 'zod';
import {
  doctorMeResponseSchema,
  phoneOtpSendRequestSchema,
  phoneOtpSendResponseSchema,
  phoneOtpVerifyRequestSchema,
  phoneOtpVerifyResponseSchema,
  sessionExchangeRequestSchema,
  sessionExchangeResponseSchema,
} from './auth.js';

const isoTimestampSchema = z.iso.datetime({ offset: true });

export const doctorRadiusKmSchema = z.union([
  z.literal(3),
  z.literal(5),
  z.literal(7),
  z.literal(10),
  z.literal(13),
  z.literal(16),
  z.literal(18),
]);

export const doctorPhoneOtpSendRequestSchema = phoneOtpSendRequestSchema;
export const doctorPhoneOtpSendResponseSchema = phoneOtpSendResponseSchema;
export const doctorPhoneOtpVerifyRequestSchema = phoneOtpVerifyRequestSchema;
export const doctorPhoneOtpVerifyResponseSchema = phoneOtpVerifyResponseSchema;
export const doctorSessionExchangeRequestSchema = sessionExchangeRequestSchema;
export const doctorSessionExchangeResponseSchema = sessionExchangeResponseSchema;

export const visitStageSchema = z.enum([
  'booked_preparing',
  'on_the_way',
  'arrived',
  'consent_gate',
  'consulting',
  'complete',
  'cancelled_by_patient',
  'cancelled_by_doctor',
  'disputed',
]);

export const doctorPaymentStatusSchema = z.enum(['due', 'verifying', 'paid', 'failed']);

export const doctorPreferencesSchema = z.object({
  receiving_requests: z.boolean(),
  radius_km: doctorRadiusKmSchema,
  notification_sound_enabled: z.boolean(),
  vibration_enabled: z.boolean(),
  /** 0 means the row has not been written yet. The first patch sends expected_version 0. */
  version: z.number().int().min(0),
});

export const doctorPreferencesPatchRequestSchema = z
  .strictObject({
    expected_version: z.number().int().min(0),
    receiving_requests: z.boolean().optional(),
    radius_km: doctorRadiusKmSchema.optional(),
    notification_sound_enabled: z.boolean().optional(),
    vibration_enabled: z.boolean().optional(),
  })
  .refine(
    (value) =>
      value.receiving_requests !== undefined ||
      value.radius_km !== undefined ||
      value.notification_sound_enabled !== undefined ||
      value.vibration_enabled !== undefined,
    { message: 'At least one preference is required' },
  );

export const doctorPresenceSummarySchema = z.object({
  lat: z.number().min(-90).max(90).nullable(),
  lng: z.number().min(-180).max(180).nullable(),
  h3_res7: z.string().regex(/^[0-9a-f]{15}$/).nullable(),
  effective_available: z.boolean(),
  location_updated_at: isoTimestampSchema.nullable(),
  version: z.number().int().min(0),
});

export const doctorPresencePatchRequestSchema = z.strictObject({
  expected_version: z.number().int().min(0),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});

/** One tap: write the fix, turn receiving on, then seed the location index. */
export const doctorStartReceivingRequestSchema = z.strictObject({
  expected_preferences_version: z.number().int().min(0),
  expected_presence_version: z.number().int().min(0),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  accuracy_m: z.number().finite().positive().lte(100),
  /** Same clock as the Start fix; seeds Redis so the first watch batch is not rejected as stale. */
  captured_at: z.iso.datetime({ offset: true }),
});

export const doctorStartReceivingResponseSchema = z.object({
  preferences: doctorPreferencesSchema,
  presence: doctorPresenceSummarySchema,
  location_index_seeded: z.boolean(),
});

export const doctorOfflineSearchSummarySchema = z.object({
  count: z.number().int().min(0).nullable(),
  available: z.boolean(),
});

export const doctorOfflineSearchSummaryQuerySchema = z.strictObject({
  radius_km: z.coerce.number().pipe(doctorRadiusKmSchema),
});

export const doctorConsultationCardSchema = z.object({
  booking_id: z.uuid(),
  completed_at: isoTimestampSchema,
  patient_name: z.string(),
  location_label: z.string(),
  fee_amount_minor: z.number().int().min(0).nullable(),
  currency: z.string().length(3).nullable(),
  payment_status: doctorPaymentStatusSchema.nullable(),
});

export const doctorActiveBookingHintSchema = z.object({
  booking_id: z.uuid(),
  visit_stage: visitStageSchema,
  patient_name: z.string(),
});

export const startBlockedReasonSchema = z.enum(['not_approved', 'occupied']);

export const unavailableReasonSchema = z.enum(['not_approved', 'on_visit', 'location_stale']);

export const doctorConsultationParamsSchema = z.object({
  bookingId: z.uuid(),
});

export const doctorDashboardResponseSchema = z.object({
  doctor: doctorMeResponseSchema,
  preferences: doctorPreferencesSchema,
  presence: doctorPresenceSummarySchema,
  offline_search_summary: doctorOfflineSearchSummarySchema,
  latest_consultation: doctorConsultationCardSchema.nullable(),
  active_booking_hint: doctorActiveBookingHintSchema.nullable(),
  /** Server gate for the Start button. Location is collected on that tap, so it is not a reason here. */
  start_receiving_allowed: z.boolean(),
  start_blocked_reason: startBlockedReasonSchema.nullable(),
  /** Why the pill is Unavailable while receiving is on. Null when not receiving or when eligible. */
  unavailable_reason: unavailableReasonSchema.nullable(),
});

export const doctorConsultationSearchBySchema = z.enum(['name', 'date', 'iso', 'location']);

export const doctorConsultationsQuerySchema = z.strictObject({
  cursor: z.string().min(8).max(512).optional(),
  limit: z.coerce.number().int().min(1).max(50).default(20),
  q: z.string().trim().min(1).max(200).optional(),
  search_by: doctorConsultationSearchBySchema.optional(),
});

export const doctorConsultationsResponseSchema = z.object({
  items: z.array(doctorConsultationCardSchema),
  next_cursor: z.string().nullable(),
});

export const doctorConsultationDetailResponseSchema = doctorConsultationCardSchema;

export type DoctorRadiusKmValue = z.infer<typeof doctorRadiusKmSchema>;
export type DoctorPreferences = z.infer<typeof doctorPreferencesSchema>;
export type DoctorPreferencesPatchRequest = z.infer<typeof doctorPreferencesPatchRequestSchema>;
export type DoctorPresenceSummary = z.infer<typeof doctorPresenceSummarySchema>;
export type DoctorPresencePatchRequest = z.infer<typeof doctorPresencePatchRequestSchema>;
export type DoctorStartReceivingRequest = z.infer<typeof doctorStartReceivingRequestSchema>;
export type DoctorStartReceivingResponse = z.infer<typeof doctorStartReceivingResponseSchema>;
export type DoctorOfflineSearchSummary = z.infer<typeof doctorOfflineSearchSummarySchema>;
export type DoctorConsultationCard = z.infer<typeof doctorConsultationCardSchema>;
export type DoctorDashboardResponse = z.infer<typeof doctorDashboardResponseSchema>;
export type StartBlockedReason = z.infer<typeof startBlockedReasonSchema>;
export type UnavailableReason = z.infer<typeof unavailableReasonSchema>;
export type DoctorConsultationsQuery = z.infer<typeof doctorConsultationsQuerySchema>;
export type DoctorConsultationsResponse = z.infer<typeof doctorConsultationsResponseSchema>;
export type DoctorConsultationDetailResponse = z.infer<typeof doctorConsultationDetailResponseSchema>;
export type VisitStage = z.infer<typeof visitStageSchema>;
export type DoctorPaymentStatus = z.infer<typeof doctorPaymentStatusSchema>;
