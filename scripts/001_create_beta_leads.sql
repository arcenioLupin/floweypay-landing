-- Migration: 001_create_beta_leads
-- Run this once against the FloweyPay Postgres database before deploying
-- the beta lead form.
--
-- Usage (psql):
--   psql $DATABASE_URL -f scripts/001_create_beta_leads.sql
--
-- Usage (from project root with .env.local set):
--   export $(grep -v '^#' .env.local | xargs) && psql $DATABASE_URL -f scripts/001_create_beta_leads.sql

CREATE TABLE IF NOT EXISTS beta_leads (
  id                  BIGSERIAL         PRIMARY KEY,
  name                TEXT              NOT NULL,
  email               TEXT              NOT NULL,
  company_name        TEXT,
  business_type       TEXT,
  already_accepts_btc BOOLEAN           NOT NULL DEFAULT FALSE,
  message             TEXT,
  source              TEXT              NOT NULL DEFAULT 'landing',
  status              TEXT              NOT NULL DEFAULT 'new',
  created_at          TIMESTAMPTZ       NOT NULL DEFAULT NOW()
);

-- Prevent duplicate submissions from the same email address.
CREATE UNIQUE INDEX IF NOT EXISTS beta_leads_email_idx
  ON beta_leads (email);
