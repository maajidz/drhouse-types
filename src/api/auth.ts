/**
 * Phase 1 auth and onboarding HTTP contracts shared by the API and clients.
 * Our JSON is snake_case. The Truecaller server callback keeps Truecaller's camelCase body.
 * Send `Idempotency-Key` (see `idempotencyKeySchema`) on Phase 1 mutations except that callback.
 */
import { z } from 'zod';

const isoTimestampSchema = z.iso.datetime({ offset: true });

export const requestNonceSchema = z.string().min(8).max(64);

export const idempotencyKeySchema = z.string().min(8).max(128);

export const authVerificationChannelSchema = z.enum(['truecaller_web', 'truecaller_native', 'msg91_otp']);

export const authVerificationStatusSchema = z.enum([
  'pending',
  'flow_invoked',
  'completed',
  'rejected',
  'expired',
]);

export const doctorOnboardingStateSchema = z.enum([
  'invited',
  'otp_verified',
  'profile_incomplete',
  'verify_pending',
  'approved',
  'rejected',
  'suspended',
]);

export const doctorVerificationStateSchema = z.enum([
  'unverified',
  'pending',
  'approved',
  'rejected',
  'suspended',
  'revoked',
]);

export const doctorGenderSchema = z.enum(['male', 'female', 'other']);

export const patientSexSchema = z.enum(['male', 'female', 'other']);

const continuationTokenSchema = z.string().min(20).max(4096);

const exchangeTokenSchema = z.string().min(43).max(128);

export const truecallerInitRequestSchema = z.discriminatedUnion('channel', [
  z.strictObject({
    channel: z.literal('truecaller_web'),
  }),
  z.strictObject({
    channel: z.literal('truecaller_native'),
    code_challenge: z.string().min(43).max(128),
    code_challenge_method: z.literal('S256'),
  }),
]);

export const truecallerInitResponseSchema = z.discriminatedUnion('channel', [
  z.object({
    channel: z.literal('truecaller_web'),
    request_nonce: requestNonceSchema,
    expires_at: isoTimestampSchema,
    deep_link_url: z.string().startsWith('truecallersdk://'),
  }),
  z.object({
    channel: z.literal('truecaller_native'),
    request_nonce: requestNonceSchema,
    expires_at: isoTimestampSchema,
    state: requestNonceSchema,
    authorization_url: z.url(),
    code_challenge_method: z.literal('S256'),
  }),
]);

/** Truecaller webhook (camelCase) or the Android native auth-code completion. */
export const truecallerCallbackRequestSchema = z.union([
  z.object({
    requestId: requestNonceSchema,
    status: z.enum(['flow_invoked', 'user_rejected', 'use_another_number']),
  }),
  z.object({
    requestId: requestNonceSchema,
    accessToken: z.string().min(1).max(4096),
    endpoint: z.url(),
  }),
  z.strictObject({
    channel: z.literal('truecaller_native'),
    request_nonce: requestNonceSchema,
    authorization_code: z.string().min(1).max(2048),
    code_verifier: z.string().min(43).max(128),
  }),
]);

export const truecallerCallbackResponseSchema = z.object({
  accepted: z.literal(true),
});

export const truecallerStatusQuerySchema = z.strictObject({
  request_nonce: requestNonceSchema,
});

export const truecallerStatusResponseSchema = z.discriminatedUnion('status', [
  z.object({
    status: z.enum(['pending', 'flow_invoked', 'rejected', 'expired']),
  }),
  z.object({
    status: z.literal('completed'),
    exchange_token: exchangeTokenSchema,
  }),
]);

const indianPhoneSchema = z
  .string()
  .trim()
  .min(10)
  .max(16)
  .refine((value) => {
    const digits = value.replace(/\D/g, '');
    const normalized = digits.length === 10 ? `91${digits}` : digits.startsWith('91') ? digits : digits;
    return /^91[6-9]\d{9}$/.test(normalized);
  }, { message: 'Enter an Indian mobile number' });

export const phoneOtpSendRequestSchema = z.strictObject({
  phone: indianPhoneSchema,
});

export const phoneOtpSendResponseSchema = z.object({
  request_nonce: requestNonceSchema,
  expires_at: isoTimestampSchema,
  resend_after_seconds: z.number().int().min(1).max(300),
});

export const phoneOtpVerifyRequestSchema = z.strictObject({
  request_nonce: requestNonceSchema,
  code: z.string().regex(/^\d{6}$/),
});

export const phoneOtpVerifyResponseSchema = z.object({
  exchange_token: exchangeTokenSchema,
  expires_at: isoTimestampSchema,
});

export const sessionExchangeRequestSchema = z.strictObject({
  request_nonce: requestNonceSchema,
  exchange_token: exchangeTokenSchema,
});

export const sessionExchangeResponseSchema = z.object({
  access_token: z.string().min(1),
  refresh_token: z.string().min(1),
  expires_in: z.number().int().positive(),
  token_type: z.literal('bearer'),
});

export const doctorInvitationRedeemRequestSchema = z.strictObject({
  code: z.string().trim().min(4).max(64),
});

export const doctorInvitationRedeemResponseSchema = z.object({
  doctor_id: z.uuid(),
  continuation_token: continuationTokenSchema,
  expires_at: isoTimestampSchema,
  onboarding_state: z.literal('invited'),
});

/** Phone comes from the verified Supabase session, not this body. */
export const doctorInvitationBindPhoneRequestSchema = z.strictObject({
  continuation_token: continuationTokenSchema,
});

export const doctorInvitationBindPhoneResponseSchema = z.object({
  doctor_id: z.uuid(),
  onboarding_state: z.literal('otp_verified'),
});

export const accountMeResponseSchema = z.object({
  id: z.uuid(),
  full_name: z.string(),
  phone_e164: z.e164().nullable(),
});

export const accountMePatchRequestSchema = z.strictObject({
  full_name: z.string().trim().min(1).max(200),
});

export const accountMePatchResponseSchema = accountMeResponseSchema;

const accountBootstrapFields = {
  full_name: z.string().trim().min(1).max(200),
  patient_full_name: z.string().trim().min(1).max(200).optional(),
  sex: patientSexSchema,
};

export const accountBootstrapRequestSchema = z.union([
  z.strictObject({
    ...accountBootstrapFields,
    date_of_birth: z.iso.date(),
    age_years: z.number().int().min(0).max(120).optional(),
  }),
  z.strictObject({
    ...accountBootstrapFields,
    date_of_birth: z.iso.date().optional(),
    age_years: z.number().int().min(0).max(120),
  }),
]);

export const accountBootstrapResponseSchema = z.object({
  account: accountMeResponseSchema,
  patient: z.object({
    id: z.uuid(),
    full_name: z.string(),
    sex: patientSexSchema,
    date_of_birth: z.iso.date().nullable(),
    age_years: z.number().int().min(0).max(120).nullable(),
  }),
  role: z.literal('self'),
});

export const doctorMeResponseSchema = z.object({
  id: z.uuid(),
  full_name: z.string(),
  gender: doctorGenderSchema,
  phone_e164: z.e164().nullable(),
  qualification: z.string().nullable(),
  specialties: z.array(z.string()).nullable(),
  license_number: z.string(),
  license_region: z.string(),
  years_experience: z.number().int().min(0).max(80).nullable(),
  affiliations: z.array(z.string()).nullable(),
  photo_storage_ref: z.string().nullable(),
  onboarding_state: doctorOnboardingStateSchema,
  verification_state: doctorVerificationStateSchema,
});

const doctorProfileFieldsSchema = z.strictObject({
  full_name: z.string().trim().min(1).max(200),
  gender: doctorGenderSchema,
  qualification: z.string().trim().min(1).max(500),
  specialties: z.array(z.string().trim().min(1).max(120)).min(1).max(20),
  license_number: z.string().trim().min(1).max(64),
  license_region: z.string().trim().min(1).max(64),
  years_experience: z.number().int().min(0).max(80),
  affiliations: z.array(z.string().trim().min(1).max(200)).max(20),
  photo_storage_ref: z.string().trim().min(1).max(512),
});

export const doctorProfilePatchRequestSchema = doctorProfileFieldsSchema;

export const doctorProfilePatchResponseSchema = doctorMeResponseSchema;

export const doctorMePatchRequestSchema = doctorProfileFieldsSchema
  .partial()
  .refine((value) => Object.values(value).some((field) => field !== undefined), {
    message: 'At least one profile field is required',
  });

export const doctorMePatchResponseSchema = doctorMeResponseSchema;

export const doctorVerificationSubmitRequestSchema = z.strictObject({
  evidence_storage_refs: z.array(z.string().trim().min(1).max(512)).min(2).max(10),
});

export const doctorVerificationSubmitResponseSchema = z.object({
  doctor: doctorMeResponseSchema,
  verification_case: z.object({
    id: z.uuid(),
    status: z.literal('submitted'),
  }),
});

export type RequestNonce = z.infer<typeof requestNonceSchema>;
export type IdempotencyKey = z.infer<typeof idempotencyKeySchema>;
export type AuthVerificationChannel = z.infer<typeof authVerificationChannelSchema>;
export type AuthVerificationStatus = z.infer<typeof authVerificationStatusSchema>;
export type DoctorOnboardingState = z.infer<typeof doctorOnboardingStateSchema>;
export type DoctorVerificationState = z.infer<typeof doctorVerificationStateSchema>;
export type DoctorGender = z.infer<typeof doctorGenderSchema>;
export type PatientSex = z.infer<typeof patientSexSchema>;

export type TruecallerInitRequest = z.infer<typeof truecallerInitRequestSchema>;
export type TruecallerInitResponse = z.infer<typeof truecallerInitResponseSchema>;
export type TruecallerCallbackRequest = z.infer<typeof truecallerCallbackRequestSchema>;
export type TruecallerCallbackResponse = z.infer<typeof truecallerCallbackResponseSchema>;
export type TruecallerStatusQuery = z.infer<typeof truecallerStatusQuerySchema>;
export type TruecallerStatusResponse = z.infer<typeof truecallerStatusResponseSchema>;

export type PhoneOtpSendRequest = z.infer<typeof phoneOtpSendRequestSchema>;
export type PhoneOtpSendResponse = z.infer<typeof phoneOtpSendResponseSchema>;
export type PhoneOtpVerifyRequest = z.infer<typeof phoneOtpVerifyRequestSchema>;
export type PhoneOtpVerifyResponse = z.infer<typeof phoneOtpVerifyResponseSchema>;

export type SessionExchangeRequest = z.infer<typeof sessionExchangeRequestSchema>;
export type SessionExchangeResponse = z.infer<typeof sessionExchangeResponseSchema>;

export type DoctorInvitationRedeemRequest = z.infer<typeof doctorInvitationRedeemRequestSchema>;
export type DoctorInvitationRedeemResponse = z.infer<typeof doctorInvitationRedeemResponseSchema>;
export type DoctorInvitationBindPhoneRequest = z.infer<
  typeof doctorInvitationBindPhoneRequestSchema
>;
export type DoctorInvitationBindPhoneResponse = z.infer<
  typeof doctorInvitationBindPhoneResponseSchema
>;

export type AccountMeResponse = z.infer<typeof accountMeResponseSchema>;
export type AccountMePatchRequest = z.infer<typeof accountMePatchRequestSchema>;
export type AccountMePatchResponse = z.infer<typeof accountMePatchResponseSchema>;
export type AccountBootstrapRequest = z.infer<typeof accountBootstrapRequestSchema>;
export type AccountBootstrapResponse = z.infer<typeof accountBootstrapResponseSchema>;

export type DoctorMeResponse = z.infer<typeof doctorMeResponseSchema>;
export type DoctorMePatchRequest = z.infer<typeof doctorMePatchRequestSchema>;
export type DoctorMePatchResponse = z.infer<typeof doctorMePatchResponseSchema>;
export type DoctorProfilePatchRequest = z.infer<typeof doctorProfilePatchRequestSchema>;
export type DoctorProfilePatchResponse = z.infer<typeof doctorProfilePatchResponseSchema>;
export type DoctorVerificationSubmitRequest = z.infer<typeof doctorVerificationSubmitRequestSchema>;
export type DoctorVerificationSubmitResponse = z.infer<
  typeof doctorVerificationSubmitResponseSchema
>;
