# ONESTOP

**Your family's digital safety companion.**

ONESTOP is a small Flask app for checking website addresses and suspicious messages. It uses transparent URL/message patterns and can optionally check website addresses with the Google Safe Browsing API.

## Run locally

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python app.py
```

Open <http://127.0.0.1:5000>.

## Try the demo

Choose **Continue as Demo**, then enter a display name and age group. Demo sessions are kept in the current browser tab's session storage; they do not use Supabase, send email, create an account, or save scan inputs. Under-18 users can preview the guardian setup and family-protection dashboard before opening the protected-user scanner; no real guardian link or alerts are created.

The scanner accepts an explicit demo request without a Supabase token so the demo dashboard can use both checks. This is a demo access path, not authentication; restrict or remove it before exposing a production deployment.

## Account sign-in setup

Optional account sign-in uses Supabase Auth for email one-time-code sign-in and a Supabase `profiles` table for each adult user's display name, age group, and selected experience mode. Supabase setup is not needed to run the demo.

1. Create a Supabase project.
2. Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `.env`. Use the public anon/publishable key, not a service-role key.
3. Run [`supabase/migrations/20261205120000_create_profiles.sql`](./supabase/migrations/20261205120000_create_profiles.sql) in the Supabase SQL Editor.
4. In Supabase Auth email templates, configure both **Magic link or OTP** and **Confirm sign up** to contain `{{ .Token }}` so the email contains a code, not just a link.
5. Configure a trusted SMTP sender for real email delivery and set the local Supabase Site URL for the app.

The browser uses the public Supabase key and Supabase's JavaScript client. Outside demo mode, the Flask scanner endpoints verify the bearer token against Supabase before scanning. Profile rows are protected by Row Level Security. Under-18 account creation and real guardian-managed profiles are not implemented yet.

Email-code sign-in is only for ONESTOP. The scanner never asks users to enter codes received in suspicious messages or banking codes.

## Optional website reputation check

Set `GOOGLE_SAFE_BROWSING_API_KEY` in `.env` to enable live Google Safe Browsing checks. The provider key is sent only to Google's Safe Browsing endpoint. Without a key, the app clearly reports that reputation was not checked. Provider errors are also reported as unavailable rather than treated as a clean result.

The scanner does not open or fetch user-supplied websites. It sends a normalized address to the configured reputation provider only when that provider is enabled. Message checks are local pattern checks and do not open links. Neither tool saves submitted checks.

## Limitations

Risk levels describe warning signs, not confirmed fraud. A low-risk result is not proof that a website or message is genuine. The message checker uses simple rules, not an AI model. Never share passwords, one-time codes, or banking credentials in response to a message or website prompt.

## Tests

```bash
python -m unittest discover -s tests -v
```
