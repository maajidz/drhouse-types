import { z } from 'zod';
import { visitStageSchema } from './doctor-home.js';

export const vitalKindSchema = z.enum(['bp', 'pulse', 'spo2', 'temp_f', 'rr', 'rbs']);
export type VitalKind = z.infer<typeof vitalKindSchema>;

export const VITAL_RANGES = {
  bp: { systolic: { min: 30, max: 380 }, diastolic: { min: 10, max: 360 } },
  pulse: { min: 20, max: 300, step: 1 },
  spo2: { min: 40, max: 100, step: 1 },
  temp_f: { min: 77, max: 113, step: 0.1 },
  rr: { min: 0, max: 80, step: 1 },
  rbs: { min: 10, max: 1500, step: 1 },
} as const;

export const VITAL_REFERENCE = {
  bp: { systolic: 120, diastolic: 80 },
  pulse: 75,
  spo2: 98,
  temp_f: 98.6,
  rr: 16,
  rbs: 90,
} as const;

export const VITAL_UNIT = {
  bp: 'mmHg',
  pulse: 'bpm',
  spo2: '%',
  temp_f: '°F',
  rr: '/min',
  rbs: 'mg/dL',
} as const;

export function vitalUnit(kind: VitalKind): (typeof VITAL_UNIT)[VitalKind] {
  return VITAL_UNIT[kind];
}

const expectedVersion = z.number().int().min(1);

export const consentKindSchema = z.enum(['audio', 'caregiver_share', 'treatment']);
export type ConsentKind = z.infer<typeof consentKindSchema>;

export const consentDoctorLocationSchema = z.strictObject({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  accuracy_m: z.number().positive().optional(),
  captured_at: z.string().datetime().optional(),
});

export const consentAttestationSchema = z.strictObject({
  channel: z.literal('verbal'),
  method: z.literal('doctor_attested'),
  location_capture: z.enum(['ok', 'unavailable', 'inaccurate']),
  doctor_location: consentDoctorLocationSchema.nullable(),
});

export const consentWriteRequestSchema = z
  .strictObject({
    expected_version: expectedVersion,
    consent_kind: consentKindSchema,
    answer: z.enum(['agreed', 'declined']),
    attestation: consentAttestationSchema.optional(),
  })
  .superRefine((body, ctx) => {
    if (body.consent_kind === 'treatment' && body.answer === 'agreed' && !body.attestation) {
      ctx.addIssue({ code: 'custom', message: 'attestation_required', path: ['attestation'] });
    }
    if (body.consent_kind !== 'treatment' && body.attestation !== undefined) {
      ctx.addIssue({ code: 'custom', message: 'attestation_not_allowed', path: ['attestation'] });
    }
  });

export const treatmentConsentStatusSchema = z.enum(['agreed', 'declined']).nullable();

const tenth = z.number().refine((value) => Math.abs(value * 10 - Math.round(value * 10)) < 1e-9, {
  message: 'temp_tenth',
});

export const vitalWriteRequestSchema = z.union([
  z.strictObject({
    expected_version: expectedVersion,
    clear: z.literal(true),
  }),
  z.strictObject({
    expected_version: expectedVersion,
    is_not_recordable: z.literal(true),
  }),
  z.strictObject({
    expected_version: expectedVersion,
    bp_systolic: z.number().int().min(30).max(380),
    bp_diastolic: z.number().int().min(10).max(360),
  }),
  z.strictObject({
    expected_version: expectedVersion,
    value: z.number(),
  }),
]);

export const noteWriteRequestSchema = z.strictObject({
  expected_version: expectedVersion,
  content: z.string().max(4000),
  clear: z.boolean(),
});

export const patientVitalReadingSchema = z.object({
  vital_kind: vitalKindSchema,
  unit: z.enum(['mmHg', 'bpm', '%', '°F', '/min', 'mg/dL']),
  systolic: z.number().int().nullable(),
  diastolic: z.number().int().nullable(),
  value: z.number().nullable(),
});

export const doctorVitalReadingSchema = patientVitalReadingSchema.extend({
  is_not_recordable: z.boolean(),
  revision: z.number().int().min(1),
});

const snapshotBase = {
  booking_id: z.uuid(),
  visit_stage: visitStageSchema,
  version: expectedVersion,
  note: z.string().nullable(),
};

export const patientClinicalSnapshotSchema = z.object({
  viewer: z.literal('patient'),
  ...snapshotBase,
  treatment_consent: treatmentConsentStatusSchema,
  vitals: z.array(patientVitalReadingSchema),
});

export const doctorClinicalSnapshotSchema = z.object({
  viewer: z.literal('doctor'),
  ...snapshotBase,
  caregiver_booking: z.boolean(),
  caregiver_share: z.enum(['agreed', 'declined']).nullable(),
  treatment_consent: treatmentConsentStatusSchema,
  vitals: z.array(doctorVitalReadingSchema),
});

export const clinicalSnapshotSchema = z.discriminatedUnion('viewer', [
  patientClinicalSnapshotSchema,
  doctorClinicalSnapshotSchema,
]);

const cursorSchema = z.string().min(1);

export const clinicalStreamEventSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('snapshot'),
    cursor: cursorSchema,
    clinical: clinicalSnapshotSchema,
  }),
  z.object({
    type: z.literal('vital.recorded'),
    cursor: cursorSchema,
    booking_id: z.uuid(),
    reading: z.union([doctorVitalReadingSchema, patientVitalReadingSchema]),
  }),
  z.object({
    type: z.literal('vital.cleared'),
    cursor: cursorSchema,
    booking_id: z.uuid(),
    vital_kind: vitalKindSchema,
  }),
  z.object({
    type: z.literal('note.revised'),
    cursor: cursorSchema,
    booking_id: z.uuid(),
    note: z.string().nullable(),
    version: expectedVersion,
  }),
  z.object({
    type: z.literal('visit.stage_changed'),
    cursor: cursorSchema,
    booking_id: z.uuid(),
    visit_stage: visitStageSchema,
    version: expectedVersion,
  }),
  z.object({
    type: z.literal('consent.recorded'),
    cursor: cursorSchema,
    booking_id: z.uuid(),
    consent_kind: consentKindSchema,
    answer: z.enum(['agreed', 'declined']),
    version: expectedVersion,
  }),
]);

export type ConsentWriteRequest = z.infer<typeof consentWriteRequestSchema>;
export type VitalWriteRequest = z.infer<typeof vitalWriteRequestSchema>;
export type NoteWriteRequest = z.infer<typeof noteWriteRequestSchema>;
export type ClinicalSnapshot = z.infer<typeof clinicalSnapshotSchema>;
export type ClinicalStreamEvent = z.infer<typeof clinicalStreamEventSchema>;
export type PatientVitalReading = z.infer<typeof patientVitalReadingSchema>;
export type DoctorVitalReading = z.infer<typeof doctorVitalReadingSchema>;

export { doctorPushDataSchema } from './realtime.js';