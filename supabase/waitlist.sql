CREATE TABLE waitlist (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  business_name text NOT NULL,
  email text NOT NULL,
  area text,
  created_at timestamptz DEFAULT now()
);
