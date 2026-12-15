import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  VITAL_RANGES,
  clinicalStreamEventSchema,
  consentWriteRequestSchema,
  doctorPushDataSchema,
  noteWriteRequestSchema,
  patientClinicalSnapshotSchema,
  vitalUnit,
  vitalWriteRequestSchema,
} from './clinical.js';
import { doctorPushDataSchema as pushFromRealtime } from './realtime.js';

const BOOKING = '22222222-2222-4222-8222-222222222222';

describe('clinical contracts', () => {
  it('locks the six ranges and rejects a temp that is not a tenth', () => {
    assert.equal(VITAL_RANGES.bp.systolic.min, 30);
    assert.equal(VITAL_RANGES.bp.systolic.max, 380);
    assert.equal(VITAL_RANGES.bp.diastolic.min, 10);
    assert.equal(VITAL_RANGES.bp.diastolic.max, 360);
    assert.equal(VITAL_RANGES.pulse.min, 20);
    assert.equal(VITAL_RANGES.pulse.max, 300);
    assert.equal(VITAL_RANGES.spo2.min, 40);
    assert.equal(VITAL_RANGES.spo2.max, 100);
    assert.equal(VITAL_RANGES.temp_f.min, 77);
    assert.equal(VITAL_RANGES.temp_f.max, 113);
    assert.equal(VITAL_RANGES.temp_f.step, 0.1);
    assert.equal(VITAL_RANGES.rr.min, 0);
    assert.equal(VITAL_RANGES.rr.max, 80);
    assert.equal(VITAL_RANGES.rbs.min, 10);
    assert.equal(VITAL_RANGES.rbs.max, 1500);
    assert.equal(vitalUnit('temp_f'), '°F');
    assert.equal(vitalUnit('pulse'), 'bpm');
    assert.equal(vitalWriteRequestSchema.safeParse({
      expected_version: 4,
      bp_systolic: 29,
      bp_diastolic: 80,
    }).success, false);
    assert.equal(vitalWriteRequestSchema.safeParse({
      expected_version: 4,
      bp_systolic: 120,
      bp_diastolic: 80,
    }).success, true);
  });

  it('parses consent and notes, and a patient snapshot has no NR flag', () => {
    assert.equal(consentWriteRequestSchema.safeParse({
      expected_version: 2,
      consent_kind: 'caregiver_share',
      answer: 'declined',
    }).success, true);
    assert.equal(noteWriteRequestSchema.safeParse({
      expected_version: 3,
      content: 'Sore throat',
      clear: false,
    }).success, true);
    assert.equal(
      consentWriteRequestSchema.safeParse({
        expected_version: 2,
        consent_kind: 'treatment',
        answer: 'agreed',
        attestation: {
          channel: 'verbal',
          method: 'doctor_attested',
          location_capture: 'ok',
          doctor_location: { lat: 28.6, lng: 77.2, accuracy_m: 12 },
        },
      }).success,
      true,
    );
    const snapshot = patientClinicalSnapshotSchema.parse({
      viewer: 'patient',
      booking_id: BOOKING,
      visit_stage: 'consulting',
      version: 5,
      treatment_consent: 'agreed',
      vitals: [{ vital_kind: 'pulse', unit: 'bpm', systolic: null, diastolic: null, value: 72 }],
      note: null,
    });
    assert.equal(JSON.stringify(snapshot).includes('is_not_recordable'), false);
    assert.equal(JSON.stringify(snapshot).includes('color'), false);
  });

  it('keeps an offer push valid and accepts a visit-stage push', () => {
    const offer = {
      notification_id: '11111111-1111-4111-8111-111111111111',
      request_id: '33333333-3333-4333-8333-333333333333',
    };
    assert.equal(pushFromRealtime.safeParse(offer).success, true);
    assert.equal(doctorPushDataSchema.safeParse({
      ...offer,
      kind: 'visit_stage',
      booking_id: BOOKING,
      visit_stage: 'consulting',
    }).success, true);
    const stream = clinicalStreamEventSchema.safeParse({
      type: 'snapshot',
      cursor: '2026-12-10T07:00:00.000Z|22222222-2222-4222-8222-222222222222',
      clinical: {
        viewer: 'patient',
        booking_id: BOOKING,
        visit_stage: 'consulting',
        version: 5,
        treatment_consent: null,
        vitals: [],
        note: null,
      },
    });
    assert.equal(stream.success, true);
    const vitalRecorded = clinicalStreamEventSchema.parse({
      type: 'vital.recorded',
      cursor: '2026-12-10T07:00:01.000Z|22222222-2222-4222-8222-222222222222',
      booking_id: BOOKING,
      reading: {
        vital_kind: 'pulse',
        unit: 'bpm',
        systolic: null,
        diastolic: null,
        value: 72,
        is_not_recordable: true,
        revision: 1,
      },
    });
    assert.equal(vitalRecorded.type, 'vital.recorded');
    if (vitalRecorded.type !== 'vital.recorded') {
      throw new Error('expected vital.recorded');
    }
    assert.equal(vitalRecorded.reading.is_not_recordable, true);
    assert.equal(vitalRecorded.reading.revision, 1);
  });
});