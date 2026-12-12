/**
 * Visit GPS cadence and ingest-mode contracts (Rust location-service + backend session mint).
 * Dedupe emits on whichever threshold is met first: distance or time since last emitted fix.
 */
import { z } from 'zod';

/** Haversine distance gate for visit-location emit (meters). */
export const VISIT_LOCATION_MIN_DISTANCE_M = 50 as const;

/** Time gate for visit-location emit (seconds). */
export const VISIT_LOCATION_MIN_INTERVAL_SEC = 15 as const;

export const locationIngestModeSchema = z.enum(['matching', 'visit']);

export type LocationIngestMode = z.infer<typeof locationIngestModeSchema>;