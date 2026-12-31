# T-Healthcare website
Static HTML/CSS/JavaScript site. In Vercel choose Framework "Other" and deploy the repository root.

## Production portal
- Open portal.html for the administrator workspace.
- The Supabase URL and browser-safe publishable key are in supabase-config.js.
- Only info@t-healthcare.co.za can register or sign in. First-time registration is completed from the portal itself; Supabase sends a verification email.
- The administrator role is assigned by a database trigger only after email verification. Other email addresses are blocked by the database.
- Patient, appointment, visit, medication, stock and sales data are stored in Supabase with Row Level Security.

See SUPABASE-PRODUCTION-SETUP.md for deployment and readiness notes. Never put a Supabase secret/service-role key in this static site.
