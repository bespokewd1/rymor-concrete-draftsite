CREATE TABLE public.quote_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  project_type TEXT NOT NULL,
  project_location TEXT NOT NULL,
  project_details TEXT NOT NULL,
  preferred_contact TEXT NOT NULL,
  CONSTRAINT quote_requests_full_name_length CHECK (char_length(full_name) BETWEEN 2 AND 100),
  CONSTRAINT quote_requests_phone_length CHECK (char_length(phone) BETWEEN 7 AND 30),
  CONSTRAINT quote_requests_email_length CHECK (char_length(email) BETWEEN 3 AND 255),
  CONSTRAINT quote_requests_project_type_length CHECK (char_length(project_type) BETWEEN 2 AND 80),
  CONSTRAINT quote_requests_location_length CHECK (char_length(project_location) BETWEEN 2 AND 120),
  CONSTRAINT quote_requests_details_length CHECK (char_length(project_details) BETWEEN 10 AND 2000),
  CONSTRAINT quote_requests_preferred_contact_check CHECK (preferred_contact IN ('Phone', 'Email'))
);

GRANT ALL ON public.quote_requests TO service_role;

ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;