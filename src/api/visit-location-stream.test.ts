import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { visitLocationStreamEventSchema } from './visit-location-stream.js';

describe('visitLocationStreamEventSchema', () => {
  it('parses location.updated', () => {
    const parsed = visitLocationStreamEventSchema.parse({
      type: 'location.updated',
      doctor_location: {
        lat: 28.61,
        lng: 77.21,
        sampled_at: '2026-12-12T09:00:00.000Z',
        accuracy_meters: 12,
      },
    });
    assert.equal(parsed.type, 'location.updated');
  });

  it('rejects polyline payloads', () => {
    assert.throws(() =>
      visitLocationStreamEventSchema.parse({
        type: 'location.updated',
        points: [{ lat: 1, lng: 2 }],
      }),
    );
  });
});