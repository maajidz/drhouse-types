import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  VISIT_LOCATION_MIN_DISTANCE_M,
  VISIT_LOCATION_MIN_INTERVAL_SEC,
  locationIngestModeSchema,
} from './visit-location.js';
import { locationIngestJwtClaimsSchema } from './realtime.js';

const DOCTOR = '11111111-1111-4111-8111-111111111111';
const BOOKING = '22222222-2222-4222-8222-222222222222';

const jwtShared = {
  sub: DOCTOR,
  aud: 'location' as const,
  purpose: 'location_ingest' as const,
  iat: 1_765_500_000,
  exp: 1_765_500_900,
};

describe('visit location ingest contracts', () => {
  it('locks cadence constants and ingest_mode enum', () => {
    assert.equal(VISIT_LOCATION_MIN_DISTANCE_M, 50);
    assert.equal(VISIT_LOCATION_MIN_INTERVAL_SEC, 15);
    assert.deepEqual(locationIngestModeSchema.options, ['matching', 'visit']);
    assert.equal(locationIngestModeSchema.safeParse('matching').success, true);
    assert.equal(locationIngestModeSchema.safeParse('visit').success, true);
    assert.equal(locationIngestModeSchema.safeParse('patient').success, false);
  });

  it('patient/matching doctor fixture omits visit_booking_id', () => {
    const parsed = locationIngestJwtClaimsSchema.safeParse({
      ...jwtShared,
      ingest_mode: 'matching',
    });
    assert.equal(parsed.success, true);
    if (parsed.success) {
      assert.equal('visit_booking_id' in parsed.data, false);
    }
    assert.equal(
      locationIngestJwtClaimsSchema.safeParse({
        ...jwtShared,
        ingest_mode: 'matching',
        visit_booking_id: BOOKING,
      }).success,
      false,
    );
  });

  it('on-the-way doctor fixture includes visit_booking_id', () => {
    const parsed = locationIngestJwtClaimsSchema.safeParse({
      ...jwtShared,
      ingest_mode: 'visit',
      visit_booking_id: BOOKING,
    });
    assert.equal(parsed.success, true);
    assert.equal(
      locationIngestJwtClaimsSchema.safeParse({
        ...jwtShared,
        ingest_mode: 'visit',
      }).success,
      false,
    );
  });
});