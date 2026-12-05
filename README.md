<<<<<<< HEAD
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
=======
<div align="center">

# 🛡️ ONESTOP
### Your Family's Digital Safety Companion

**One family. Different generations. One safer digital world.**

[![Hackathon](https://img.shields.io/badge/Built_For-PromptWars_×_Quad_Bengaluru-blueviolet?style=for-the-badge)](https://github.com/hazare-sab/ONESTOP)
[![Status](https://img.shields.io/badge/Status-Active_Development-yellow?style=for-the-badge)](https://github.com/hazare-sab/ONESTOP)
[![Backend](https://img.shields.io/badge/Backend-Python_|_Flask-blue?style=for-the-badge&logo=flask&logoColor=white)](https://github.com/hazare-sab/ONESTOP)

[Explore Features](#-what-were-building) · [See How It Adapts](#-how-it-adapts-to-your-family) · [Tech Stack](#-tech-stack)

</div>

---

## 🚨 The Real Problem Isn't Just Scams

Imagine three scenarios happening in the same household right now:
* 📞 **Your father** gets an urgent call claiming his bank account will be blocked in 2 hours.
* 🎮 **Your younger sibling** clicks a suspicious link promising free in-game currency.
* 🎁 **Your grandparent** receives a WhatsApp message claiming they won a lottery reward.

Traditional security tools show the exact same technical warning to all three—a wall of jargon that makes sense to a developer, but means nothing to everyone else.

> **ONESTOP bridges that gap.** Instead of a one-size-fits-all alert, it adapts scam detection and guidance to the person holding the screen.

---

## 🎮 How It Adapts to Your Family
*Click each profile below to see how ONESTOP tailors its response to the exact same threat:*

<details>
<summary><b>👴 Less Digitally Experienced Users (Grandparents / Elders)</b></summary>
<br>

* **Tone:** Calm, reassuring, zero technical jargon.
* **What they see:** *"Stop! Do not share any OTP or click this link. Your bank will never ask for details like this over a message."*
* **Next Step:** One-tap button to call a trusted family member or block the sender.
</details>

<details>
<summary><b>👨‍👩‍👧 Everyday Users (Parents / Working Professionals)</b></summary>
<br>

* **Tone:** Clear, practical, and direct.
* **What they see:** *"High Risk: This link mimics an official bank domain (look closely at the spelling). It uses false urgency to steal login credentials."*
* **Next Step:** Checklist on how to verify via the official app or helpline.
</details>

<details>
<summary><b>👨‍💻 Tech-Savvy Users (Developers / Students)</b></summary>
<br>

* **Tone:** Analytical and data-backed.
* **What they see:** *"Phishing Signal Detected: Newly registered domain (2 days old), mismatched SSL certificate issuer, and suspicious redirect chain."*
* **Next Step:** Full URL breakdown, WHOIS flags, and domain reputation metrics.
</details>

---

## 🔍 What We're Building

| Module | What It Does | Status |
| :--- | :--- | :---: |
| **🔗 Website Safety Scanner** | Analyzes suspicious URLs for phishing patterns, fake domains, and redirects. | 🟡 In Progress |
| **🧠 Age-Aware Guidance** | Rewrites threat explanations based on the user's digital comfort level. | 🟡 In Progress |
| **🕵️ Scam Intelligence** | Detects psychological triggers like false urgency, fear, and reward bait. | ⚪ Planned |
| **🛡️ Actionable Protection** | Gives clear, step-by-step recovery actions if a user already clicked. | ⚪ Planned |
| **👨‍👩‍👧‍👦 Family-First Dashboard** | Connects family members into a shared, easy-to-manage safety net. | ⚪ Planned |

---

## ⚙️ Tech Stack

* **Backend:** Python, Flask
* **Frontend:** *In active development*
* **Scam Analysis Engine:** *In active development*
* **Database:** *In active development*

---

## 🎯 my Mission

Staying safe online shouldn't require a degree in cybersecurity. Whether you're 15 or 75, ONESTOP gives you clarity when it matters most.

<div align="center">

---

Built with purpose for **PromptWars × Quad Bengaluru – Fraud Shield Challenge**

*ONESTOP — One platform. Every generation. Safer digital experiences.*

</div>
>>>>>>> 6215017b18dbe68571152a585ac635eb52aaee74
