/**
 * Shared domain types (product handoff) and generated Supabase `Database` types.
 */

export type {
  CompositeTypes,
  Database,
  Enums,
  Json,
  Tables,
  TablesInsert,
  TablesUpdate,
} from './database.generated.js';

export { Constants } from './database.generated.js';

export * from './api/auth.js';
export * from './api/bookings.js';
export * from './api/clinical.js';
export * from './api/doctor-home.js';
export * from './api/matching.js';
export * from './api/matching-confirm.js';
export * from './api/realtime.js';
export * from './api/visit-location.js';
export * from './api/visit-location-stream.js';

export type BookingState =
  'BOOKED_PREPARING' | 'ON_THE_WAY' | 'ARRIVED' | 'CONSENT_GATE' | 'CONSULTING' | 'COMPLETE';

export type PaymentState = 'DUE' | 'VERIFYING' | 'PAID' | 'FAILED';

export const DOCTOR_RADIUS_KM_OPTIONS = [3, 5, 7, 10, 13, 16, 18] as const;
export type DoctorRadiusKm = (typeof DOCTOR_RADIUS_KM_OPTIONS)[number];

export type ApiHealthResponse = {
  status: 'ok';
  service: string;
  version: string;
};
