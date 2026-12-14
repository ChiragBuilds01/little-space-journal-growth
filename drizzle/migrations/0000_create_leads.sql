CREATE TABLE public.consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone_number text NOT NULL,
  country_code text NOT NULL DEFAULT '+91',
  email text NOT NULL,
  consultation_reason text NOT NULL,
  additional_message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.journal_downloads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone_number text,
  interest_reason text,
  marketing_consent boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX consultation_requests_created_idx ON public.consultation_requests (created_at desc);
CREATE INDEX journal_downloads_created_idx ON public.journal_downloads (created_at desc);
GRANT ALL ON public.consultation_requests, public.journal_downloads TO service_role;
ALTER TABLE public.consultation_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_downloads ENABLE ROW LEVEL SECURITY;