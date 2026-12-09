/*
 * CLI preamble captured with an earlier `supabase gen types` run (not valid TypeScript).
 * Warning: --db-url is deprecated and will be removed in v4. Use --remote=<db-url> instead, or --remote=dfnuydimzpnkfywkieay with an access token set
 * Target: custom Postgres (db.dfnuydimzpnkfywkieay.supabase.co:5432)
 * Connecting to db.dfnuydimzpnkfywkieay.supabase.co 5432
 * Generated TypeScript is unformatted. Format it with:
 *   npx oxfmt <generated-file.ts>
 */

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "public": {
          Tables: {
            "account_patient_roles": {
                  Row: {
                    "account_id": string,"created_at": string,"id": string,"patient_id": string,"role": string,"status": string
                  }
                  ComputedFields: never
                  Insert: {
                    "account_id": string,"created_at"?: string,"id"?: string,"patient_id": string,"role": string,"status"?: string
                  }
                  Update: {
                    "account_id"?: string,"created_at"?: string,"id"?: string,"patient_id"?: string,"role"?: string,"status"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "account_patient_roles_account_id_fkey"
      columns: ["account_id"]
isOneToOne: false
      referencedRelation: "account_profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "account_patient_roles_patient_id_fkey"
      columns: ["patient_id"]
isOneToOne: false
      referencedRelation: "patients"
      referencedColumns: ["id"]
    }
                  ]
                },"account_profiles": {
                  Row: {
                    "created_at": string,"deleted_at": string | null,"full_name": string,"id": string,"phone_e164": string | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"deleted_at"?: string | null,"full_name": string,"id": string,"phone_e164"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"deleted_at"?: string | null,"full_name"?: string,"id"?: string,"phone_e164"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"addresses": {
                  Row: {
                    "account_id": string,"city": string,"country_code": string,"created_at": string,"h3_res7": string | null,"id": string,"label": string | null,"line1": string,"line2": string | null,"locality": string | null,"location": unknown,"postal_code": string | null,"state": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "account_id": string,"city": string,"country_code"?: string,"created_at"?: string,"h3_res7"?: string | null,"id"?: string,"label"?: string | null,"line1": string,"line2"?: string | null,"locality"?: string | null,"location": unknown,"postal_code"?: string | null,"state": string,"updated_at"?: string
                  }
                  Update: {
                    "account_id"?: string,"city"?: string,"country_code"?: string,"created_at"?: string,"h3_res7"?: string | null,"id"?: string,"label"?: string | null,"line1"?: string,"line2"?: string | null,"locality"?: string | null,"location"?: unknown,"postal_code"?: string | null,"state"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "addresses_account_id_fkey"
      columns: ["account_id"]
isOneToOne: false
      referencedRelation: "account_profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"audit_events": {
                  Row: {
                    "action": string,"actor_account_id": string | null,"actor_doctor_id": string | null,"client_session_id": string | null,"created_at": string,"id": string,"occurred_at": string,"resource_id": string,"resource_type": string,"result": string
                  }
                  ComputedFields: never
                  Insert: {
                    "action": string,"actor_account_id"?: string | null,"actor_doctor_id"?: string | null,"client_session_id"?: string | null,"created_at"?: string,"id"?: string,"occurred_at"?: string,"resource_id": string,"resource_type": string,"result"?: string
                  }
                  Update: {
                    "action"?: string,"actor_account_id"?: string | null,"actor_doctor_id"?: string | null,"client_session_id"?: string | null,"created_at"?: string,"id"?: string,"occurred_at"?: string,"resource_id"?: string,"resource_type"?: string,"result"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "audit_events_actor_account_id_fkey"
      columns: ["actor_account_id"]
isOneToOne: false
      referencedRelation: "account_profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "audit_events_actor_doctor_id_fkey"
      columns: ["actor_doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    }
                  ]
                },"auth_session_exchanges": {
                  Row: {
                    "consumed_at": string | null,"created_at": string,"expires_at": string,"id": string,"token_hash": string,"verification_session_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "consumed_at"?: string | null,"created_at"?: string,"expires_at": string,"id"?: string,"token_hash": string,"verification_session_id": string
                  }
                  Update: {
                    "consumed_at"?: string | null,"created_at"?: string,"expires_at"?: string,"id"?: string,"token_hash"?: string,"verification_session_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "auth_session_exchanges_verification_session_id_fkey"
      columns: ["verification_session_id"]
isOneToOne: false
      referencedRelation: "auth_verification_sessions"
      referencedColumns: ["id"]
    }
                  ]
                },"auth_verification_sessions": {
                  Row: {
                    "audience": string,"auth_user_id": string | null,"channel": string,"code_challenge": string | null,"completed_at": string | null,"created_at": string,"expires_at": string,"id": string,"otp_attempts": number,"otp_hash": string | null,"phone_e164": string | null,"request_nonce": string,"status": string
                  }
                  ComputedFields: never
                  Insert: {
                    "audience"?: string,"auth_user_id"?: string | null,"channel": string,"code_challenge"?: string | null,"completed_at"?: string | null,"created_at"?: string,"expires_at": string,"id"?: string,"otp_attempts"?: number,"otp_hash"?: string | null,"phone_e164"?: string | null,"request_nonce": string,"status"?: string
                  }
                  Update: {
                    "audience"?: string,"auth_user_id"?: string | null,"channel"?: string,"code_challenge"?: string | null,"completed_at"?: string | null,"created_at"?: string,"expires_at"?: string,"id"?: string,"otp_attempts"?: number,"otp_hash"?: string | null,"phone_e164"?: string | null,"request_nonce"?: string,"status"?: string
                  }
                  Relationships: [
                    
                  ]
                },"booking_clinical_records": {
                  Row: {
                    "booking_id": string,"completed_by_doctor_id": string | null,"created_at": string,"locked_at": string | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "booking_id": string,"completed_by_doctor_id"?: string | null,"created_at"?: string,"locked_at"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "booking_id"?: string,"completed_by_doctor_id"?: string | null,"created_at"?: string,"locked_at"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "booking_clinical_records_booking_id_fkey"
      columns: ["booking_id"]
isOneToOne: true
      referencedRelation: "bookings"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "booking_clinical_records_completed_by_doctor_id_fkey"
      columns: ["completed_by_doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    }
                  ]
                },"booking_consent_records": {
                  Row: {
                    "answer": Database["public"]['Enums']["consent_answer"],"booking_id": string,"consent_kind": Database["public"]['Enums']["consent_kind"],"created_at": string,"id": string,"patient_id": string,"recorded_at": string,"recorded_by_doctor_id": string,"revoked_at": string | null,"spoken_script_version": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "answer": Database["public"]['Enums']["consent_answer"],"booking_id": string,"consent_kind": Database["public"]['Enums']["consent_kind"],"created_at"?: string,"id"?: string,"patient_id": string,"recorded_at"?: string,"recorded_by_doctor_id": string,"revoked_at"?: string | null,"spoken_script_version"?: string | null
                  }
                  Update: {
                    "answer"?: Database["public"]['Enums']["consent_answer"],"booking_id"?: string,"consent_kind"?: Database["public"]['Enums']["consent_kind"],"created_at"?: string,"id"?: string,"patient_id"?: string,"recorded_at"?: string,"recorded_by_doctor_id"?: string,"revoked_at"?: string | null,"spoken_script_version"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "booking_consent_records_booking_id_fkey"
      columns: ["booking_id"]
isOneToOne: false
      referencedRelation: "bookings"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "booking_consent_records_patient_id_fkey"
      columns: ["patient_id"]
isOneToOne: false
      referencedRelation: "patients"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "booking_consent_records_recorded_by_doctor_id_fkey"
      columns: ["recorded_by_doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    }
                  ]
                },"booking_record_amendments": {
                  Row: {
                    "amended_by_doctor_id": string,"amendment_number": number,"booking_id": string,"created_at": string,"id": string,"reason_text": string
                  }
                  ComputedFields: never
                  Insert: {
                    "amended_by_doctor_id": string,"amendment_number": number,"booking_id": string,"created_at"?: string,"id"?: string,"reason_text": string
                  }
                  Update: {
                    "amended_by_doctor_id"?: string,"amendment_number"?: number,"booking_id"?: string,"created_at"?: string,"id"?: string,"reason_text"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "booking_record_amendments_amended_by_doctor_id_fkey"
      columns: ["amended_by_doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "booking_record_amendments_booking_id_fkey"
      columns: ["booking_id"]
isOneToOne: false
      referencedRelation: "booking_clinical_records"
      referencedColumns: ["booking_id"]
    }
                  ]
                },"bookings": {
                  Row: {
                    "arrived_at": string | null,"booker_account_id": string,"cancelled_at": string | null,"clinical_note_latest_revision": number | null,"completed_at": string | null,"confirmed_at": string,"consultation_started_at": string | null,"created_at": string,"departed_at": string | null,"doctor_id": string,"id": string,"patient_id": string,"preparing_started_at": string | null,"request_id": string,"updated_at": string,"version": number,"visit_address_id": string,"visit_stage": string
                  }
                  ComputedFields: never
                  Insert: {
                    "arrived_at"?: string | null,"booker_account_id": string,"cancelled_at"?: string | null,"clinical_note_latest_revision"?: number | null,"completed_at"?: string | null,"confirmed_at"?: string,"consultation_started_at"?: string | null,"created_at"?: string,"departed_at"?: string | null,"doctor_id": string,"id"?: string,"patient_id": string,"preparing_started_at"?: string | null,"request_id": string,"updated_at"?: string,"version"?: number,"visit_address_id": string,"visit_stage"?: string
                  }
                  Update: {
                    "arrived_at"?: string | null,"booker_account_id"?: string,"cancelled_at"?: string | null,"clinical_note_latest_revision"?: number | null,"completed_at"?: string | null,"confirmed_at"?: string,"consultation_started_at"?: string | null,"created_at"?: string,"departed_at"?: string | null,"doctor_id"?: string,"id"?: string,"patient_id"?: string,"preparing_started_at"?: string | null,"request_id"?: string,"updated_at"?: string,"version"?: number,"visit_address_id"?: string,"visit_stage"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "bookings_booker_account_id_fkey"
      columns: ["booker_account_id"]
isOneToOne: false
      referencedRelation: "account_profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "bookings_doctor_id_fkey"
      columns: ["doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "bookings_patient_id_fkey"
      columns: ["patient_id"]
isOneToOne: false
      referencedRelation: "patients"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "bookings_request_id_fkey"
      columns: ["request_id"]
isOneToOne: false
      referencedRelation: "matching_requests"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "bookings_visit_address_id_fkey"
      columns: ["visit_address_id"]
isOneToOne: false
      referencedRelation: "addresses"
      referencedColumns: ["id"]
    }
                  ]
                },"clinical_documents": {
                  Row: {
                    "booking_id": string,"created_at": string,"document_type": string,"finalized_at": string | null,"id": string,"patient_id": string,"status": string,"storage_ref": string | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "booking_id": string,"created_at"?: string,"document_type": string,"finalized_at"?: string | null,"id"?: string,"patient_id": string,"status"?: string,"storage_ref"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "booking_id"?: string,"created_at"?: string,"document_type"?: string,"finalized_at"?: string | null,"id"?: string,"patient_id"?: string,"status"?: string,"storage_ref"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "clinical_documents_booking_id_fkey"
      columns: ["booking_id"]
isOneToOne: false
      referencedRelation: "bookings"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "clinical_documents_patient_id_fkey"
      columns: ["patient_id"]
isOneToOne: false
      referencedRelation: "patients"
      referencedColumns: ["id"]
    }
                  ]
                },"clinical_note_revisions": {
                  Row: {
                    "booking_id": string,"changed_by_doctor_id": string,"cleared": boolean,"content_ciphertext": string | null,"created_at": string,"id": string,"occurred_at": string,"revision": number
                  }
                  ComputedFields: never
                  Insert: {
                    "booking_id": string,"changed_by_doctor_id": string,"cleared"?: boolean,"content_ciphertext"?: string | null,"created_at"?: string,"id"?: string,"occurred_at"?: string,"revision": number
                  }
                  Update: {
                    "booking_id"?: string,"changed_by_doctor_id"?: string,"cleared"?: boolean,"content_ciphertext"?: string | null,"created_at"?: string,"id"?: string,"occurred_at"?: string,"revision"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "clinical_note_revisions_booking_id_fkey"
      columns: ["booking_id"]
isOneToOne: false
      referencedRelation: "bookings"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "clinical_note_revisions_changed_by_doctor_id_fkey"
      columns: ["changed_by_doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    }
                  ]
                },"doctor_holds": {
                  Row: {
                    "created_at": string,"doctor_id": string,"expires_at": string,"extended_at": string | null,"extension_used": boolean,"id": string,"presented_at": string,"released_at": string | null,"request_id": string,"status": string,"updated_at": string,"version": number
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"doctor_id": string,"expires_at": string,"extended_at"?: string | null,"extension_used"?: boolean,"id"?: string,"presented_at"?: string,"released_at"?: string | null,"request_id": string,"status"?: string,"updated_at"?: string,"version"?: number
                  }
                  Update: {
                    "created_at"?: string,"doctor_id"?: string,"expires_at"?: string,"extended_at"?: string | null,"extension_used"?: boolean,"id"?: string,"presented_at"?: string,"released_at"?: string | null,"request_id"?: string,"status"?: string,"updated_at"?: string,"version"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "doctor_holds_doctor_id_fkey"
      columns: ["doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "doctor_holds_request_id_fkey"
      columns: ["request_id"]
isOneToOne: false
      referencedRelation: "matching_requests"
      referencedColumns: ["id"]
    }
                  ]
                },"doctor_invitation_codes": {
                  Row: {
                    "code_hash": string,"created_at": string,"expires_at": string,"id": string,"max_uses": number,"redeemed_at": string | null,"redeemed_doctor_id": string | null,"use_count": number
                  }
                  ComputedFields: never
                  Insert: {
                    "code_hash": string,"created_at"?: string,"expires_at": string,"id"?: string,"max_uses"?: number,"redeemed_at"?: string | null,"redeemed_doctor_id"?: string | null,"use_count"?: number
                  }
                  Update: {
                    "code_hash"?: string,"created_at"?: string,"expires_at"?: string,"id"?: string,"max_uses"?: number,"redeemed_at"?: string | null,"redeemed_doctor_id"?: string | null,"use_count"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "doctor_invitation_codes_redeemed_doctor_id_fkey"
      columns: ["redeemed_doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    }
                  ]
                },"doctor_occupancy": {
                  Row: {
                    "booking_id": string | null,"created_at": string,"doctor_id": string,"expires_at": string | null,"hold_id": string | null,"occupancy_kind": Database["public"]['Enums']["occupancy_kind"],"request_id": string,"updated_at": string,"version": number
                  }
                  ComputedFields: never
                  Insert: {
                    "booking_id"?: string | null,"created_at"?: string,"doctor_id": string,"expires_at"?: string | null,"hold_id"?: string | null,"occupancy_kind": Database["public"]['Enums']["occupancy_kind"],"request_id": string,"updated_at"?: string,"version"?: number
                  }
                  Update: {
                    "booking_id"?: string | null,"created_at"?: string,"doctor_id"?: string,"expires_at"?: string | null,"hold_id"?: string | null,"occupancy_kind"?: Database["public"]['Enums']["occupancy_kind"],"request_id"?: string,"updated_at"?: string,"version"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "doctor_occupancy_booking_id_fkey"
      columns: ["booking_id"]
isOneToOne: false
      referencedRelation: "bookings"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "doctor_occupancy_doctor_id_fkey"
      columns: ["doctor_id"]
isOneToOne: true
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "doctor_occupancy_hold_id_fkey"
      columns: ["hold_id"]
isOneToOne: false
      referencedRelation: "doctor_holds"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "doctor_occupancy_request_id_fkey"
      columns: ["request_id"]
isOneToOne: false
      referencedRelation: "matching_requests"
      referencedColumns: ["id"]
    }
                  ]
                },"doctor_offline_sessions": {
                  Row: {
                    "created_at": string,"doctor_id": string,"ended_at": string | null,"id": string,"started_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"doctor_id": string,"ended_at"?: string | null,"id"?: string,"started_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"doctor_id"?: string,"ended_at"?: string | null,"id"?: string,"started_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "doctor_offline_sessions_doctor_id_fkey"
      columns: ["doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    }
                  ]
                },"doctor_preferences": {
                  Row: {
                    "created_at": string,"doctor_id": string,"notification_sound_enabled": boolean,"radius_km": number,"receiving_requests": boolean,"updated_at": string,"version": number,"vibration_enabled": boolean
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"doctor_id": string,"notification_sound_enabled"?: boolean,"radius_km"?: number,"receiving_requests"?: boolean,"updated_at"?: string,"version"?: number,"vibration_enabled"?: boolean
                  }
                  Update: {
                    "created_at"?: string,"doctor_id"?: string,"notification_sound_enabled"?: boolean,"radius_km"?: number,"receiving_requests"?: boolean,"updated_at"?: string,"version"?: number,"vibration_enabled"?: boolean
                  }
                  Relationships: [
                    {
      foreignKeyName: "doctor_preferences_doctor_id_fkey"
      columns: ["doctor_id"]
isOneToOne: true
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    }
                  ]
                },"doctor_presence": {
                  Row: {
                    "coarse_location": unknown,"doctor_id": string,"effective_available": boolean,"h3_res7": string | null,"last_seen_at": string,"location_updated_at": string | null,"updated_at": string,"version": number
                  }
                  ComputedFields: never
                  Insert: {
                    "coarse_location"?: unknown,"doctor_id": string,"effective_available"?: boolean,"h3_res7"?: string | null,"last_seen_at"?: string,"location_updated_at"?: string | null,"updated_at"?: string,"version"?: number
                  }
                  Update: {
                    "coarse_location"?: unknown,"doctor_id"?: string,"effective_available"?: boolean,"h3_res7"?: string | null,"last_seen_at"?: string,"location_updated_at"?: string | null,"updated_at"?: string,"version"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "doctor_presence_doctor_id_fkey"
      columns: ["doctor_id"]
isOneToOne: true
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    }
                  ]
                },"doctor_verification_cases": {
                  Row: {
                    "created_at": string,"doctor_id": string,"evidence_storage_refs": (string)[],"id": string,"rejection_reason_code": string | null,"reviewed_at": string | null,"reviewer_account_id": string | null,"status": string,"submitted_at": string | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"doctor_id": string,"evidence_storage_refs"?: (string)[],"id"?: string,"rejection_reason_code"?: string | null,"reviewed_at"?: string | null,"reviewer_account_id"?: string | null,"status"?: string,"submitted_at"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"doctor_id"?: string,"evidence_storage_refs"?: (string)[],"id"?: string,"rejection_reason_code"?: string | null,"reviewed_at"?: string | null,"reviewer_account_id"?: string | null,"status"?: string,"submitted_at"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "doctor_verification_cases_doctor_id_fkey"
      columns: ["doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "doctor_verification_cases_reviewer_account_id_fkey"
      columns: ["reviewer_account_id"]
isOneToOne: false
      referencedRelation: "account_profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"doctors": {
                  Row: {
                    "affiliations": (string)[] | null,"auth_user_id": string | null,"created_at": string,"deleted_at": string | null,"full_name": string,"gender": Database["public"]['Enums']["doctor_gender"],"id": string,"license_number": string,"license_region": string,"onboarding_state": string,"phone_e164": string | null,"photo_storage_ref": string | null,"qualification": string | null,"specialties": (string)[] | null,"updated_at": string,"verification_state": string,"verified_at": string | null,"verified_until": string | null,"years_experience": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "affiliations"?: (string)[] | null,"auth_user_id"?: string | null,"created_at"?: string,"deleted_at"?: string | null,"full_name": string,"gender": Database["public"]['Enums']["doctor_gender"],"id"?: string,"license_number": string,"license_region": string,"onboarding_state"?: string,"phone_e164"?: string | null,"photo_storage_ref"?: string | null,"qualification"?: string | null,"specialties"?: (string)[] | null,"updated_at"?: string,"verification_state"?: string,"verified_at"?: string | null,"verified_until"?: string | null,"years_experience"?: number | null
                  }
                  Update: {
                    "affiliations"?: (string)[] | null,"auth_user_id"?: string | null,"created_at"?: string,"deleted_at"?: string | null,"full_name"?: string,"gender"?: Database["public"]['Enums']["doctor_gender"],"id"?: string,"license_number"?: string,"license_region"?: string,"onboarding_state"?: string,"phone_e164"?: string | null,"photo_storage_ref"?: string | null,"qualification"?: string | null,"specialties"?: (string)[] | null,"updated_at"?: string,"verification_state"?: string,"verified_at"?: string | null,"verified_until"?: string | null,"years_experience"?: number | null
                  }
                  Relationships: [
                    
                  ]
                },"domain_events": {
                  Row: {
                    "aggregate_id": string,"aggregate_type": string,"aggregate_version": number,"attempt_count": number,"available_at": string,"created_at": string,"dead_lettered_at": string | null,"event_id": string,"event_type": string,"id": string,"last_error_code": string | null,"locked_by": string | null,"locked_until": string | null,"occurred_at": string,"payload": NonNullable<Json>,"published_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "aggregate_id": string,"aggregate_type": string,"aggregate_version": number,"attempt_count"?: number,"available_at"?: string,"created_at"?: string,"dead_lettered_at"?: string | null,"event_id": string,"event_type": string,"id"?: string,"last_error_code"?: string | null,"locked_by"?: string | null,"locked_until"?: string | null,"occurred_at"?: string,"payload"?: NonNullable<Json>,"published_at"?: string | null
                  }
                  Update: {
                    "aggregate_id"?: string,"aggregate_type"?: string,"aggregate_version"?: number,"attempt_count"?: number,"available_at"?: string,"created_at"?: string,"dead_lettered_at"?: string | null,"event_id"?: string,"event_type"?: string,"id"?: string,"last_error_code"?: string | null,"locked_by"?: string | null,"locked_until"?: string | null,"occurred_at"?: string,"payload"?: NonNullable<Json>,"published_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"matching_request_dispatches": {
                  Row: {
                    "created_at": string,"distance_m": number,"doctor_id": string,"h3_res7": string,"id": string,"request_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"distance_m": number,"doctor_id": string,"h3_res7": string,"id"?: string,"request_id": string
                  }
                  Update: {
                    "created_at"?: string,"distance_m"?: number,"doctor_id"?: string,"h3_res7"?: string,"id"?: string,"request_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "matching_request_dispatches_doctor_id_fkey"
      columns: ["doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "matching_request_dispatches_request_id_fkey"
      columns: ["request_id"]
isOneToOne: false
      referencedRelation: "matching_requests"
      referencedColumns: ["id"]
    }
                  ]
                },"matching_requests": {
                  Row: {
                    "booker_account_id": string,"cancelled_at": string | null,"confirmed_at": string | null,"created_at": string,"current_search_radius_km": number,"expansion_message_shown_at": string | null,"expired_at": string | null,"female_doctor_only": boolean,"five_minute_prompt_shown_at": string | null,"id": string,"last_radius_expansion_at": string | null,"offer_presented_at": string | null,"patient_id": string,"radius_cycle_started_at": string,"started_at": string,"status": string,"updated_at": string,"version": number,"visit_address_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "booker_account_id": string,"cancelled_at"?: string | null,"confirmed_at"?: string | null,"created_at"?: string,"current_search_radius_km"?: number,"expansion_message_shown_at"?: string | null,"expired_at"?: string | null,"female_doctor_only"?: boolean,"five_minute_prompt_shown_at"?: string | null,"id"?: string,"last_radius_expansion_at"?: string | null,"offer_presented_at"?: string | null,"patient_id": string,"radius_cycle_started_at"?: string,"started_at"?: string,"status"?: string,"updated_at"?: string,"version"?: number,"visit_address_id": string
                  }
                  Update: {
                    "booker_account_id"?: string,"cancelled_at"?: string | null,"confirmed_at"?: string | null,"created_at"?: string,"current_search_radius_km"?: number,"expansion_message_shown_at"?: string | null,"expired_at"?: string | null,"female_doctor_only"?: boolean,"five_minute_prompt_shown_at"?: string | null,"id"?: string,"last_radius_expansion_at"?: string | null,"offer_presented_at"?: string | null,"patient_id"?: string,"radius_cycle_started_at"?: string,"started_at"?: string,"status"?: string,"updated_at"?: string,"version"?: number,"visit_address_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "matching_requests_booker_account_id_fkey"
      columns: ["booker_account_id"]
isOneToOne: false
      referencedRelation: "account_profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "matching_requests_patient_id_fkey"
      columns: ["patient_id"]
isOneToOne: false
      referencedRelation: "patients"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "matching_requests_visit_address_id_fkey"
      columns: ["visit_address_id"]
isOneToOne: false
      referencedRelation: "addresses"
      referencedColumns: ["id"]
    }
                  ]
                },"matching_search_impressions": {
                  Row: {
                    "created_at": string,"id": string,"impression_at": string,"matching_request_id": string | null,"patient_id": string,"qualification_filter": string | null,"rough_location": unknown,"search_radius_km": number
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"impression_at"?: string,"matching_request_id"?: string | null,"patient_id": string,"qualification_filter"?: string | null,"rough_location": unknown,"search_radius_km": number
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"impression_at"?: string,"matching_request_id"?: string | null,"patient_id"?: string,"qualification_filter"?: string | null,"rough_location"?: unknown,"search_radius_km"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "matching_search_impressions_matching_request_id_fkey"
      columns: ["matching_request_id"]
isOneToOne: false
      referencedRelation: "matching_requests"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "matching_search_impressions_patient_id_fkey"
      columns: ["patient_id"]
isOneToOne: false
      referencedRelation: "patients"
      referencedColumns: ["id"]
    }
                  ]
                },"mutation_idempotency": {
                  Row: {
                    "actor_account_id": string | null,"actor_doctor_id": string | null,"completed_at": string | null,"created_at": string,"expires_at": string | null,"http_method": string,"idempotency_key": string,"request_fingerprint": string | null,"resource_id": string | null,"resource_type": string | null,"response_body": Json | null,"response_status": number | null,"route_pattern": string
                  }
                  ComputedFields: never
                  Insert: {
                    "actor_account_id"?: string | null,"actor_doctor_id"?: string | null,"completed_at"?: string | null,"created_at"?: string,"expires_at"?: string | null,"http_method": string,"idempotency_key": string,"request_fingerprint"?: string | null,"resource_id"?: string | null,"resource_type"?: string | null,"response_body"?: Json | null,"response_status"?: number | null,"route_pattern": string
                  }
                  Update: {
                    "actor_account_id"?: string | null,"actor_doctor_id"?: string | null,"completed_at"?: string | null,"created_at"?: string,"expires_at"?: string | null,"http_method"?: string,"idempotency_key"?: string,"request_fingerprint"?: string | null,"resource_id"?: string | null,"resource_type"?: string | null,"response_body"?: Json | null,"response_status"?: number | null,"route_pattern"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "mutation_idempotency_actor_account_id_fkey"
      columns: ["actor_account_id"]
isOneToOne: false
      referencedRelation: "account_profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "mutation_idempotency_actor_doctor_id_fkey"
      columns: ["actor_doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    }
                  ]
                },"notifications": {
                  Row: {
                    "body": string,"booking_id": string | null,"created_at": string,"id": string,"kind": string,"read_at": string | null,"recipient_account_id": string | null,"recipient_doctor_id": string | null,"title": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body": string,"booking_id"?: string | null,"created_at"?: string,"id"?: string,"kind": string,"read_at"?: string | null,"recipient_account_id"?: string | null,"recipient_doctor_id"?: string | null,"title": string
                  }
                  Update: {
                    "body"?: string,"booking_id"?: string | null,"created_at"?: string,"id"?: string,"kind"?: string,"read_at"?: string | null,"recipient_account_id"?: string | null,"recipient_doctor_id"?: string | null,"title"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "notifications_booking_id_fkey"
      columns: ["booking_id"]
isOneToOne: false
      referencedRelation: "bookings"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "notifications_recipient_account_id_fkey"
      columns: ["recipient_account_id"]
isOneToOne: false
      referencedRelation: "account_profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "notifications_recipient_doctor_id_fkey"
      columns: ["recipient_doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    }
                  ]
                },"patients": {
                  Row: {
                    "age_years": number | null,"created_at": string,"created_by_account_id": string,"date_of_birth": string | null,"deleted_at": string | null,"full_name": string,"id": string,"sex": Database["public"]['Enums']["patient_sex"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "age_years"?: number | null,"created_at"?: string,"created_by_account_id": string,"date_of_birth"?: string | null,"deleted_at"?: string | null,"full_name": string,"id"?: string,"sex": Database["public"]['Enums']["patient_sex"],"updated_at"?: string
                  }
                  Update: {
                    "age_years"?: number | null,"created_at"?: string,"created_by_account_id"?: string,"date_of_birth"?: string | null,"deleted_at"?: string | null,"full_name"?: string,"id"?: string,"sex"?: Database["public"]['Enums']["patient_sex"],"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "patients_created_by_account_id_fkey"
      columns: ["created_by_account_id"]
isOneToOne: false
      referencedRelation: "account_profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"payment_ledger_entries": {
                  Row: {
                    "amount_minor": number,"beneficiary_ref": string | null,"created_at": string,"currency": string,"event_type": string,"id": string,"occurred_at": string,"payer_ref": string | null,"payment_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "amount_minor": number,"beneficiary_ref"?: string | null,"created_at"?: string,"currency"?: string,"event_type": string,"id"?: string,"occurred_at"?: string,"payer_ref"?: string | null,"payment_id": string
                  }
                  Update: {
                    "amount_minor"?: number,"beneficiary_ref"?: string | null,"created_at"?: string,"currency"?: string,"event_type"?: string,"id"?: string,"occurred_at"?: string,"payer_ref"?: string | null,"payment_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "payment_ledger_entries_payment_id_fkey"
      columns: ["payment_id"]
isOneToOne: false
      referencedRelation: "payments"
      referencedColumns: ["id"]
    }
                  ]
                },"payment_webhook_receipts": {
                  Row: {
                    "created_at": string,"id": string,"payment_id": string | null,"provider": string,"provider_event_id": string,"received_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"payment_id"?: string | null,"provider": string,"provider_event_id": string,"received_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"payment_id"?: string | null,"provider"?: string,"provider_event_id"?: string,"received_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "payment_webhook_receipts_payment_id_fkey"
      columns: ["payment_id"]
isOneToOne: false
      referencedRelation: "payments"
      referencedColumns: ["id"]
    }
                  ]
                },"payments": {
                  Row: {
                    "amount_minor": number,"booking_id": string,"created_at": string,"currency": string,"failure_code": string | null,"id": string,"idempotency_key": string,"provider": string,"provider_payment_id": string | null,"status": Database["public"]['Enums']["payment_status"],"updated_at": string,"verified_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "amount_minor": number,"booking_id": string,"created_at"?: string,"currency"?: string,"failure_code"?: string | null,"id"?: string,"idempotency_key": string,"provider": string,"provider_payment_id"?: string | null,"status"?: Database["public"]['Enums']["payment_status"],"updated_at"?: string,"verified_at"?: string | null
                  }
                  Update: {
                    "amount_minor"?: number,"booking_id"?: string,"created_at"?: string,"currency"?: string,"failure_code"?: string | null,"id"?: string,"idempotency_key"?: string,"provider"?: string,"provider_payment_id"?: string | null,"status"?: Database["public"]['Enums']["payment_status"],"updated_at"?: string,"verified_at"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "payments_booking_id_fkey"
      columns: ["booking_id"]
isOneToOne: false
      referencedRelation: "bookings"
      referencedColumns: ["id"]
    }
                  ]
                },"quotes": {
                  Row: {
                    "amount_total_minor": number,"booking_id": string,"created_at": string,"currency": string,"frozen_at": string,"id": string,"line_items": NonNullable<Json>,"request_id": string | null,"tax_policy_version": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "amount_total_minor": number,"booking_id": string,"created_at"?: string,"currency"?: string,"frozen_at"?: string,"id"?: string,"line_items"?: NonNullable<Json>,"request_id"?: string | null,"tax_policy_version"?: string | null
                  }
                  Update: {
                    "amount_total_minor"?: number,"booking_id"?: string,"created_at"?: string,"currency"?: string,"frozen_at"?: string,"id"?: string,"line_items"?: NonNullable<Json>,"request_id"?: string | null,"tax_policy_version"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "quotes_booking_id_fkey"
      columns: ["booking_id"]
isOneToOne: true
      referencedRelation: "bookings"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "quotes_request_id_fkey"
      columns: ["request_id"]
isOneToOne: false
      referencedRelation: "matching_requests"
      referencedColumns: ["id"]
    }
                  ]
                },"request_doctor_candidates": {
                  Row: {
                    "accepted_at": string | null,"created_at": string,"declined_at": string | null,"doctor_id": string,"id": string,"invalidated_at": string | null,"position": number,"request_id": string,"state": string,"updated_at": string,"version": number
                  }
                  ComputedFields: never
                  Insert: {
                    "accepted_at"?: string | null,"created_at"?: string,"declined_at"?: string | null,"doctor_id": string,"id"?: string,"invalidated_at"?: string | null,"position": number,"request_id": string,"state"?: string,"updated_at"?: string,"version"?: number
                  }
                  Update: {
                    "accepted_at"?: string | null,"created_at"?: string,"declined_at"?: string | null,"doctor_id"?: string,"id"?: string,"invalidated_at"?: string | null,"position"?: number,"request_id"?: string,"state"?: string,"updated_at"?: string,"version"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "request_doctor_candidates_doctor_id_fkey"
      columns: ["doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "request_doctor_candidates_request_id_fkey"
      columns: ["request_id"]
isOneToOne: false
      referencedRelation: "matching_requests"
      referencedColumns: ["id"]
    }
                  ]
                },"review_tags": {
                  Row: {
                    "created_at": string,"id": string,"review_id": string,"sentiment": string,"tag_code": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"review_id": string,"sentiment": string,"tag_code": string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"review_id"?: string,"sentiment"?: string,"tag_code"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "review_tags_review_id_fkey"
      columns: ["review_id"]
isOneToOne: false
      referencedRelation: "reviews"
      referencedColumns: ["id"]
    }
                  ]
                },"reviews": {
                  Row: {
                    "booking_id": string,"comment": string | null,"created_at": string,"doctor_id": string,"id": string,"patient_id": string,"stars": number
                  }
                  ComputedFields: never
                  Insert: {
                    "booking_id": string,"comment"?: string | null,"created_at"?: string,"doctor_id": string,"id"?: string,"patient_id": string,"stars": number
                  }
                  Update: {
                    "booking_id"?: string,"comment"?: string | null,"created_at"?: string,"doctor_id"?: string,"id"?: string,"patient_id"?: string,"stars"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "reviews_booking_id_fkey"
      columns: ["booking_id"]
isOneToOne: true
      referencedRelation: "bookings"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "reviews_doctor_id_fkey"
      columns: ["doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "reviews_patient_id_fkey"
      columns: ["patient_id"]
isOneToOne: false
      referencedRelation: "patients"
      referencedColumns: ["id"]
    }
                  ]
                },"visit_location_samples": {
                  Row: {
                    "accuracy_meters": number | null,"booking_id": string,"created_at": string,"id": string,"location": unknown,"sampled_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "accuracy_meters"?: number | null,"booking_id": string,"created_at"?: string,"id"?: string,"location": unknown,"sampled_at"?: string
                  }
                  Update: {
                    "accuracy_meters"?: number | null,"booking_id"?: string,"created_at"?: string,"id"?: string,"location"?: unknown,"sampled_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "visit_location_samples_booking_id_fkey"
      columns: ["booking_id"]
isOneToOne: false
      referencedRelation: "bookings"
      referencedColumns: ["id"]
    }
                  ]
                },"visit_timeline_events": {
                  Row: {
                    "booking_id": string,"created_at": string,"event_type": string,"id": string,"occurred_at": string,"source_event_id": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "booking_id": string,"created_at"?: string,"event_type": string,"id"?: string,"occurred_at"?: string,"source_event_id"?: string | null
                  }
                  Update: {
                    "booking_id"?: string,"created_at"?: string,"event_type"?: string,"id"?: string,"occurred_at"?: string,"source_event_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "visit_timeline_events_booking_id_fkey"
      columns: ["booking_id"]
isOneToOne: false
      referencedRelation: "bookings"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "visit_timeline_events_source_event_id_fkey"
      columns: ["source_event_id"]
isOneToOne: false
      referencedRelation: "domain_events"
      referencedColumns: ["id"]
    }
                  ]
                },"vital_measurement_revisions": {
                  Row: {
                    "booking_id": string,"bp_diastolic": number | null,"bp_systolic": number | null,"created_at": string,"id": string,"is_current": boolean,"is_not_recordable": boolean,"recorded_at": string,"recorded_by_doctor_id": string,"revision": number,"value_numeric": number | null,"vital_kind": Database["public"]['Enums']["vital_kind"]
                  }
                  ComputedFields: never
                  Insert: {
                    "booking_id": string,"bp_diastolic"?: number | null,"bp_systolic"?: number | null,"created_at"?: string,"id"?: string,"is_current"?: boolean,"is_not_recordable"?: boolean,"recorded_at"?: string,"recorded_by_doctor_id": string,"revision": number,"value_numeric"?: number | null,"vital_kind": Database["public"]['Enums']["vital_kind"]
                  }
                  Update: {
                    "booking_id"?: string,"bp_diastolic"?: number | null,"bp_systolic"?: number | null,"created_at"?: string,"id"?: string,"is_current"?: boolean,"is_not_recordable"?: boolean,"recorded_at"?: string,"recorded_by_doctor_id"?: string,"revision"?: number,"value_numeric"?: number | null,"vital_kind"?: Database["public"]['Enums']["vital_kind"]
                  }
                  Relationships: [
                    {
      foreignKeyName: "vital_measurement_revisions_booking_id_fkey"
      columns: ["booking_id"]
isOneToOne: false
      referencedRelation: "bookings"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "vital_measurement_revisions_recorded_by_doctor_id_fkey"
      columns: ["recorded_by_doctor_id"]
isOneToOne: false
      referencedRelation: "doctors"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            [_ in never]: never
          }
          Enums: {
            "consent_answer": "agreed"|"declined","consent_kind": "audio"|"caregiver_share","doctor_gender": "male"|"female"|"other","occupancy_kind": "hold"|"booking","patient_sex": "male"|"female"|"other","payment_status": "due"|"verifying"|"paid"|"failed","vital_kind": "bp"|"pulse"|"spo2"|"temp_f"|"rr"|"rbs"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "public": {
          Enums: {
            "consent_answer": ["agreed", "declined"],"consent_kind": ["audio", "caregiver_share"],"doctor_gender": ["male", "female", "other"],"occupancy_kind": ["hold", "booking"],"patient_sex": ["male", "female", "other"],"payment_status": ["due", "verifying", "paid", "failed"],"vital_kind": ["bp", "pulse", "spo2", "temp_f", "rr", "rbs"]
          }
        }
} as const
