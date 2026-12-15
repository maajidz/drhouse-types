/**
 * Booking-scoped visit location SSE payload contracts (patient Mapbox stream).
 * JSON is snake_case; `doctor_location` matches GET booking `doctor_location` when present.
 */
import { z } from 'zod';
import { visitStageSchema } from './doctor-home.js';

const isoTimestampSchema = z.iso.datetime({ offset: true });

export const doctorLocationSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  sampled_at: isoTimestampSchema,
  accuracy_meters: z.number().min(0).nullable(),
});
export type DoctorLocation = z.infer<typeof doctorLocationSchema>;

export const visitLocationStreamSnapshotSchema = z.object({
  type: z.literal('snapshot'),
  visit_stage: visitStageSchema,
  doctor_location: doctorLocationSchema.nullable(),
});

export const visitLocationStreamUpdatedSchema = z.object({
  type: z.literal('location.updated'),
  doctor_location: doctorLocationSchema,
});

export const visitLocationStreamClearedSchema = z.object({
  type: z.literal('location.cleared'),
  reason: z.enum(['stale', 'stage']),
});

export const visitLocationStreamEventSchema = z.discriminatedUnion('type', [
  visitLocationStreamSnapshotSchema,
  visitLocationStreamUpdatedSchema,
  visitLocationStreamClearedSchema,
]);
export type VisitLocationStreamEvent = z.infer<typeof visitLocationStreamEventSchema>;