import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  bookingGetResponseSchema,
  visitLocationSampleRequestSchema,
} from '../dist/index.js';

describe('visit location contracts', () => {
  it('parses ingest body', () => {
    const parsed = visitLocationSampleRequestSchema.safeParse({
      sample: {
        lat: 12.97,
        lng: 77.59,
        captured_at: '2026-12-12T07:30:00.000Z',
        accuracy_m: 12,
      },
    });
    assert.equal(parsed.success, true);
  });

  it('parses booking GET with nullable doctor_location', () => {
    const parsed = bookingGetResponseSchema.safeParse({
      booking_id: '22222222-2222-4222-8222-222222222222',
      request_id: '11111111-1111-4111-8111-111111111111',
      visit_stage: 'on_the_way',
      version: 2,
      doctor: {
        doctor_id: '33333333-3333-4333-8333-333333333333',
        display_name: 'Dr. Shah',
        credentials_label: 'MBBS',
        gender: 'female',
        distance_m: 1200,
      },
      eta_seconds: 600,
      hold_expires_at: null,
      doctor_location: {
        lat: 12.97,
        lng: 77.59,
        sampled_at: '2026-12-12T07:30:00.000Z',
        accuracy_meters: 15,
      },
    });
    assert.equal(parsed.success, true);
  });
});