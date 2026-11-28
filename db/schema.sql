-- Raznet Solutions — Corporate website: database schema
--
-- Enquiries: lead capture from /contact (the enquiry form).
-- Assessments: interactive business assessment results (scorecards).

CREATE TABLE IF NOT EXISTS enquiries (
  id               BIGSERIAL PRIMARY KEY,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  company_name     VARCHAR(255),
  contact_name     VARCHAR(255) NOT NULL,
  email            VARCHAR(255) NOT NULL,
  phone            VARCHAR(50),
  service_interest VARCHAR(255) NOT NULL DEFAULT 'Other',
  message          TEXT NOT NULL,
  source           VARCHAR(100) NOT NULL DEFAULT 'website'
);

CREATE INDEX IF NOT EXISTS enquiries_created_at_idx ON enquiries (created_at);

CREATE TABLE IF NOT EXISTS assessments (
  id             BIGSERIAL PRIMARY KEY,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  assessment_id  VARCHAR(50) NOT NULL,
  score          INTEGER NOT NULL,
  tier           VARCHAR(50) NOT NULL,
  responses      JSONB,
  email          VARCHAR(255)
);

CREATE INDEX IF NOT EXISTS assessments_created_at_idx ON assessments (created_at);
