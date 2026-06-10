-- Migration: 002_beta_leads_verification
-- Adds email verification fields to beta_leads.
-- Safe to run multiple times: all statements use IF NOT EXISTS / IF EXISTS.
--
-- Usage (psql):
--   psql $DATABASE_URL -f scripts/002_beta_leads_verification.sql
--
-- Usage (from project root with .env.local set):
--   export $(grep -v '^#' .env.local | xargs) && psql $DATABASE_URL -f scripts/002_beta_leads_verification.sql

ALTER TABLE beta_leads
  ADD COLUMN IF NOT EXISTS email_verified            BOOLEAN     NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS verification_token_hash   TEXT,
  ADD COLUMN IF NOT EXISTS verification_expires_at   TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS verified_at               TIMESTAMPTZ;

-- Fast token lookup (partial index: only rows that currently have a pending token).
CREATE INDEX IF NOT EXISTS beta_leads_token_hash_idx
  ON beta_leads (verification_token_hash)
  WHERE verification_token_hash IS NOT NULL;
