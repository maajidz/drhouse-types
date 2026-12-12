import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import * as types from '../dist/index.js';

const DOCTOR = '11111111-1111-4111-8111-111111111111';

function dashboardBody(reason) {
  return {
    doctor: {
      id: DOCTOR,
      full_name: 'Dr. Shah',
      gender: 'female',
      phone_e164: '+919800000000',
      qualification: 'MBBS',
      specialties: ['Family medicine'],
      license_number: 'KA-1',
      license_region: 'KA',
      years_experience: 8,
      affiliations: [],
      photo_storage_ref: null,
      onboarding_state: 'approved',
      verification_state: 'approved',
    },
    preferences: {
      receiving_requests: true,
      radius_km: 7,
      notification_sound_enabled: true,
      vibration_enabled: true,
      version: 1,
    },
    presence: {
      lat: 12.97,
      lng: 77.59,
      h3_res7: '8761892e4ffffff',
      effective_available: false,
      location_updated_at: '2026-12-12T00:00:00.000Z',
      version: 2,
    },
    offline_search_summary: { count: null, available: false },
    latest_consultation: null,
    active_booking_hint: null,
    start_receiving_allowed: true,
    start_blocked_reason: null,
    unavailable_reason: reason,
  };
}

describe('availability contracts', () => {
  it('keeps unavailable_reason on the dashboard', () => {
    const parsed = types.doctorDashboardResponseSchema.safeParse(dashboardBody('location_stale'));
    assert.equal(parsed.success, true);
    if (parsed.success) {
      assert.equal(parsed.data.unavailable_reason, 'location_stale');
    }
    assert.equal(types.doctorDashboardResponseSchema.safeParse(dashboardBody('busy')).success, false);
    assert.equal(types.doctorDashboardResponseSchema.safeParse(dashboardBody(null)).success, true);
  });

  it('keeps dispatched_count on the matching GET snapshot', () => {
    const parsed = types.matchingRequestGetResponseSchema.safeParse({
      request_id: '22222222-2222-4222-8222-222222222222',
      status: 'searching',
      radius_km: 7,
      hold_expires_at: null,
      version: 1,
      booking_id: null,
      hold_extension_used: false,
      offer: null,
      dispatched_count: 0,
    });
    assert.equal(parsed.success, true);
    if (parsed.success) {
      assert.equal(parsed.data.dispatched_count, 0);
    }
  });

  it('exports the presence freshness body', () => {
    assert.equal(typeof types.presenceFreshnessRequestSchema?.safeParse, 'function');
    const parsed = types.presenceFreshnessRequestSchema.safeParse({ doctor_id: DOCTOR });
    assert.equal(parsed.success, true);
    assert.equal(
      types.presenceFreshnessRequestSchema.safeParse({ doctor_id: DOCTOR, captured_at: '2026-12-12T00:00:00.000Z' }).success,
      false,
    );
    const response = types.presenceFreshnessResponseSchema.safeParse({
      doctor_id: DOCTOR,
      applied: true,
      last_seen_at: '2026-12-12T00:00:00.000Z',
      effective_available: true,
    });
    assert.equal(response.success, true);
    if (response.success) {
      assert.equal(response.data.last_seen_at, '2026-12-12T00:00:00.000Z');
    }
    assert.equal(
      types.presenceFreshnessResponseSchema.safeParse({
        doctor_id: DOCTOR,
        applied: false,
        last_seen_at: null,
        effective_available: false,
      }).success,
      true,
    );
  });
});
