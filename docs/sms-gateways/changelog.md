---
title: Changelog
description: SMS Gateways release history and version updates.
---

# Changelog

All notable changes to SMS Gateways are documented here.

## Version 1.0.37 — 2026-12

- Fixed drivers registered in code not showing their settings form (`getSettingForm()`) on the settings page

## Version 1.0.36 — 2026-10

- Added compatibility with Botble Ecommerce SaaS: the licence is managed once by the platform, stores no longer see licence screens, and scheduled tasks run for each store
- Added a "Send SMS inline (bypass the queue)" setting for shared hosting without a queue worker
- Improved licence settings so only super admins can see and manage them
- Improved System Health so it stays visible even when the licence section is hidden
- Fixed System Health showing a stopped cron job as healthy

## Version 1.0.35 — 2026-07-30

### Added

- **New setting: Send SMS inline (bypass the queue)** (Admin → SMS Gateways → Settings, default off). Turn this on for shared hosting that drives the queue worker from a once-per-minute cron. Since v1.0.33 dispatches SMS to a dedicated `sms-gateways` queue, and the cron line most hosts hand out (`php artisan queue:work --stop-when-empty --max-time=55`) reads only the `default` queue, switching `QUEUE_CONNECTION` from `sync` to `database` on those installs silently stopped SMS altogether — with `queue:failed` empty and `queue:work --once` reporting "nothing to process", because nothing was ever wrong with the jobs, they were simply in a queue nobody read. Inline mode sends SMS during the request so OTP arrives instantly, while order emails, vendor notifications and the invoice PDF stay on the database queue. Leave it off on a VPS running a continuous worker. See [Queue Setup](./usage/queue.md#shared-hosting-with-a-cron-worker-—-turn-on-inline-mode).

### Fixed

- **System Health showed a green cron status for a cron that had stopped running.** The cron-alive age was computed with `now()->diffInSeconds()`, which is signed in Carbon 3, so a past heartbeat produced a negative age that passed every staleness threshold.

## Version 1.0.34 — 2026-05-22

### Fixed

- **OTP expired the moment it was created on MySQL/MariaDB installs where `explicit_defaults_for_timestamp` is OFF** (the default on MariaDB &lt;10.10, which CloudPanel ships). Under that flag the first `NOT NULL TIMESTAMP` column in a table silently acquires `ON UPDATE CURRENT_TIMESTAMP` — for `smsg_otps` that column is `expires_at`, so the follow-up write that links the delivery log rewrote the expiry to the current timestamp. Customers entered the correct code and got "OTP is incorrect / no active OTP" regardless of the configured TTL. An idempotent migration re-declares the column with an explicit `DEFAULT` and no `ON UPDATE`. PostgreSQL and SQLite installs were never affected and the migration no-ops there.

## Version 1.0.33 — 2026-05-16

### Changed

- **Async SMS sending is now opt-in via `QUEUE_CONNECTION` — no plugin file edits required.** `DispatchSmsJob` and `RetryFailedSmsJob` implement Laravel's `ShouldQueue` and target a dedicated `sms-gateways` queue. Shared-hosting installs keep `QUEUE_CONNECTION=sync` (Laravel default) and jobs continue to run inline — the behaviour you had on v1.0.32 is unchanged for those installs. VPS / dedicated installs set `QUEUE_CONNECTION=database|redis|sqs`, point a worker at `--queue=sms-gateways,default`, and the checkout / login response returns immediately instead of waiting on the carrier HTTP call. See the new [Queue Setup](./usage/queue.md) page for the worker / Supervisor recipe.

### Notes

- Until v1.0.32, customers who wanted async had to manually patch `DispatchSmsJob` to add `implements ShouldQueue` — that edit was wiped on the next plugin update. v1.0.33 makes async a config switch and ships the right defaults for both hosting models.
- `$tries = 1` on both jobs keeps Laravel's worker from auto-retrying on top of the plugin's existing retry ladder (`SmsRetryCommand` + `RetryFailedSmsJob`).

## Version 1.0.32 — 2026-05

- Wrong code on the login OTP page no longer redirects to a 429 'Too Many Requests' page. The login verify page now re-renders inline with the error banner, matching the password-reset page behaviour. Same fix applied to the member login OTP flow
- OTP step countdown on register / checkout / order-tracking pages no longer shows large overflow values like 3558 seconds when the global OTP TTL setting is bumped above the per-purpose value. The OTP row now persists with the per-purpose TTL ({purpose}_otp_ttl_seconds) instead of always falling back to the global default
- Custom HTTP drivers now accept any input phone format. Local-format input (e.g. 01926273785) is auto-normalised to E.164 using the configured default country before applying the chosen phone format (E164 / LOCAL / STRIPPED_PLUS). Fixes 'Invalid Mobile Number' errors when admin Test Send or host plugins call the driver directly with a local-format phone — affected MimSMS, BulkSMSDhaka, SSL Wireless, Alpha SMS

## Version 1.0.31 — 2026-05

- Login OTP root cause fixed: the customer_login_response filter never actually fired on real customer logins because of an upstream Botble Ecommerce code path that returned the wrong value from attemptLogin(). v1.0.31 bridges Laravel's Auth\Events\Login event directly, so the OTP gate now fires on every successful customer sign-in even on installs where the standard filter chain was silently bypassed
- Post-registration and post-password-reset auto-logins are NOT intercepted (route-name guard) — customer just proved phone ownership and a second OTP would be redundant

## Version 1.0.30 — 2026-05

- MimSMS preset body template no longer sends a literal "CampaignId": "null" string (the upstream API was likely to reject the optional field with that value) — apply the preset again

## Version 1.0.29 — 2026-05

- MimSMS preset switched to the correct UserName/Apikey/MobileNumber/SenderName/Message field shape (was rejecting with HTTP 401 "Invalid UserName & Password" on the previous v1.0.28 preset). Fill in BOTH the Username AND API Key fields when applying the preset
- Login OTP interceptor now writes an unconditional [smsg.login_otp] filter invoked log line on every login attempt, plus a one-shot boot-time confirmation log when the filter is registered — helps diagnose installs where the OTP step appears not to fire

## Version 1.0.28 — 2026-05

- OTP step countdown no longer overflows (was showing values like 1790s instead of the configured 300s) on register / checkout / order-tracking re-renders — now uses the actual OTP TTL
- Order-tracking wrong OTP no longer bounces to a 429 page — re-renders the OTP step inline with the error banner, same shape password-reset and v1.0.27 register/checkout already had
- Order-tracking OTP page now shows a friendly notice when the per-phone rate limit is hit, instead of Laravel's bare 429 page
- MimSMS preset switched from POST form-encoded to POST JSON — fixes the HTTP 415 Unsupported Media Type response the API now returns

## Version 1.0.27 — 2026-05

- Wrong OTP entry no longer redirects away from the OTP cells on Register / Checkout / Order Tracking pages — the cells stay on screen with an inline error banner, matching the password-reset behaviour
- OTP cell-grid layout (4-cell row + card chrome) now renders correctly on themes that override input width (Shofy, Bootstrap-based themes, Tailwind-based themes)

## Version 1.0.26 — 2026-05

- OTP step pages now render with a styled card + cell-grid layout on every theme, including Shofy and other themes that don't ship .smsg-* CSS — five customer-facing pages (registration OTP, login OTP, checkout OTP, order tracking OTP, set-new-password) previously rendered as bare HTML because the cell styling shipped inline on only two of seven pages.
- Standard email-based forgot-password page now auto-injects a 'Reset by phone (SMS) instead' link when phone-based password reset is enabled, no theme edit required — link disappears automatically when the feature is off.
- CustomerLoginOtpInterceptor now writes a single-line skip-reason entry to laravel.log on every login attempt where OTP doesn't fire (feature_disabled, phone_column_empty, verified_in_session, registration_trust_window), so 'login OTP not asking' diagnoses go from guesswork to a one-line answer.

## Version 1.0.25 — 2026-05

- Auto-login after registration OTP now actually completes when the post-registration phone-verify feature is also enabled — the registration OTP gate already proves phone ownership, so the redundant phone-verify SMS that immediately followed (and was tripping the 60-second per-phone cooldown, aborting the request mid-flight and dumping customers on the login page) is now skipped within a 10-minute trust window.

## Version 1.0.22 — 2026-05

- Post-registration phone-verify page (/otp/verify) now caps the displayed expiry countdown to the configured registration OTP TTL setting and seeds new OTP rows with the same value, so the page no longer shows a longer lifetime than the admin set.
- Added admin setting Auto-submit OTP form when all digits entered (off by default). When enabled, every OTP step page submits automatically as soon as the customer fills the last digit cell, removing the extra Verify click.

## Version 1.0.19 — 2026-05

- Fixed Custom HTTP SMS Driver "LOCAL" phone format to actually produce the national 11-digit shape promised by the form label (e.g. +8801712345678 → 01712345678). Previously the driver only stripped the country code without re-prepending the trunk-0, so BulkSMSDhaka and similar Bangladesh aggregators rejected sends with "Phone number must be 11 digit". Bangladesh, Vietnam, and UK now strip the country code and prepend a leading 0; India (mobile) and US/Canada only strip. To activate the fix, open Admin → SMS Gateways → Custom HTTP Drivers → your BulkSMSDhaka driver and set Phone format to LOCAL.

## Version 1.0.18 — 2026-05

- Fixed Login OTP and Registration OTP templates getting stuck "Inactive" on Admin → SMS Gateways → SMS Templates after a manual disable, partial DB restore, or upgrade from an older build. The plugin now self-heals these mandatory templates on the next OTP attempt and the templates page renders them as Active regardless of the underlying DB flag, so registration / login OTP can never silently drop sends due to a stale row.
- Fixed {shop_name} and {order_total} placeholders rendering as empty strings in the Order Shipping Status Updated SMS template. Both variables were advertised in the template editor's "Available variables" panel but the runtime adapter only supplied 6 of the 8 vars, so a body like "Order {order_id} is {shipping_status}. - {shop_name}" sent without the shop name. Both variables now resolve correctly at send time.
- Wired Admin → Settings → SMS Gateways → Fallback Driver into the dispatch path. The setting was previously cosmetic — the form saved it but the dispatcher never used it. The job now retries the same body / phone through the configured fallback driver when the primary returns a non-accepted response, and Delivery Logs record which carrier actually delivered the message. The country-route resolver still controls primary driver selection; fallback only engages on primary failure.

## Version 1.0.17 — 2026-05

- After a successful registration OTP verify, the customer is now signed in automatically and lands on the customer dashboard with "Your account has been created and you are now logged in" — even when the shop has email verification enabled. Previously they were bounced to the login page and (with login OTP enabled) immediately received a second OTP, even though the phone had just been proven seconds earlier.
- Login OTP is now suppressed for 10 minutes after a successful registration OTP verify on the same browser, for the same phone number. Eliminates the back-to-back register-OTP → login-OTP flash on phone-only flows. The trust window is per-session — switching browsers, clearing cookies, or letting 10 minutes pass restores the normal login OTP gate.
- New admin toggle: Admin → Settings → SMS Gateways → Enable auto-login after successful phone verification (default ON). Turn off if you want to keep customers on the existing email-verification login flow after registering.

## Version 1.0.16 — 2026-05

- Fixed misleading "verification session expired" toast on the register page after a successful first verify. A duplicate Verify (or Resend) submitted within 5 minutes of completing registration now redirects to the customer dashboard with an "Account created" notice (auto-login flow) or to the login page with "Account created — please log in" (email-verification flow), instead of bouncing back to the empty register form. Other OTP flows (checkout, login, order tracking, member, job apply, hotel/car booking, consult) get a friendlier "Your verification has already been completed" notice on the entry URL.

## Version 1.0.15 — 2026-05

- Improved registration / login / checkout / order tracking OTP step to redirect customers back to the entry page (with a flash notice) when the pending OTP step session has expired, instead of surfacing Laravel's bare 419 page with no way back
- Added migration that seeds 13 default OTP templates (otp_login, otp_registration, otp_checkout, otp_phone_verify, otp_password_reset, otp_order_tracking, otp_member_login, otp_member_register, otp_member_password_reset, otp_job_apply, otp_car_booking, otp_hotel_booking, otp_consult_request) on plugin activation — fixes silent "No template found, skipping send" on installs whose database lost manually-created templates after a partial restore

## Version 1.0.10 — 2026-05

- Added SSL Wireless and BulkSMSDhaka starter presets for the Custom HTTP SMS Driver (Bangladesh)
- Added post-registration phone verification page with default styling and multi-guard support (customer, member, real-estate, job-board)
- Added phone_verified_at column to ec_customers, members, re_accounts, and jb_accounts (idempotent migrations)
- Added duplicate-dispatch guard to drop SMS sent twice within a 10s window when host plugins double-fire order events
- Added expanded rate-limit coverage at channel-level, global-level, and OtpService caps
- Improved Custom Driver edit form (slug uniqueness, layout, field hints, integer coercion for HTTP code ranges)
- Fixed Custom Driver edit form rejecting Save with 'slug has already been taken'
- Fixed OTP intercept middleware burning real OTP SMS on every keystroke from JS validator probes
- Fixed EnsurePhoneVerified middleware redirecting to a non-existent route after registration (404 fix)
- Fixed EnsurePhoneVerified triggering for the admin (web) guard

## Version 1.0.5 — 2026-04-28

### Added

- **SSL Wireless preset** for the Custom HTTP Driver — Bangladesh's largest enterprise SMS aggregator (banks, government, insurance). One-click pre-fill at `Admin → SMS Gateways → Custom Drivers → Create?preset=sslwireless`. See [SSL Wireless driver guide](./drivers/sslwireless.md).
- **BulkSMSDhaka preset** for the Custom HTTP Driver — Bangladeshi SMS provider on the `bulksmsdhaka.net` domain (different vendor from BulkSMSBD). One-click pre-fill at `?preset=bulksmsdhaka`. See [BulkSMSDhaka driver guide](./drivers/bulksmsdhaka.md).
- Structural unit tests for the preset registry covering required-key set, HTTP method / auth type / phone format enums, HTTPS endpoint, and JSON-validity for POST_JSON body templates.
- Placeholder-validity test that catches typos in `body_template` referencing unknown variables (`{whatever}`) the runtime renderer cannot substitute.

### Notes

- Both new presets are **starter configs**: the form pre-fills endpoint, headers, body template, and success indicators, but the API key and sender ID still need to be entered before saving.
- `BulkSMSDhaka` description explicitly disambiguates the vendor from `BulkSMSBD` (`bulksmsbd.net`) and `BulkSMS Bangladesh` (`bulksmsbd.com`) to prevent admins from routing traffic to the wrong provider.

## Version 1.0.4 — 2026-04-28

### Added

- Post-registration phone verification page at `GET /otp/verify` — proper controller, view, routes plus migrations adding `phone_verified_at` to `ec_customers`, `members`, and real-estate / job-board account tables (idempotent guards on `Schema::hasColumn`).

### Fixed

- OTP intercept middleware no longer hijacks Botble's JS validator probes — was previously surfacing "Whoops" errors and burning real OTP SMS on every keystroke during live field validation.
- `EnsurePhoneVerified` middleware redirects to a real route and preserves `url.intended`. Was previously redirecting to a non-existent route causing 404s on every page load after registration.
- `EnsurePhoneVerified` skips the admin (`web`) guard so admins are not forced through SMS verification on every backend page load.

## Version 1.0.2 — 2026-04

- Fixed Custom Drivers Success HTTP range fields rejecting valid status codes

## Version 1.0.1 — 2026-04

- Added custom HTTP SMS driver — configure any REST-based SMS provider from admin without writing code
- Added eSMS.vn driver for Vietnam
- Added customer-account OTP flows: login, registration, password reset, and phone verification
- Added order-tracking OTP for guest order lookup
- Added full Member plugin OTP integration
- Improved driver credentials UX with saved-value display and placeholders
- Improved SMS template editor and default copy
- Improved license activation to match the official Botble plugin pattern
- Improved translations across multiple languages
- Fixed order SMS not firing on shared hosting — now runs synchronously and falls back to shipping phone
- Fixed rate limiter silently dropping sends when '0 = unlimited' was saved from the settings form
- Fixed Delivery Log missing entries for throttled and filter-cancelled sends
- Fixed Order Confirmed SMS not triggering when an order moved to processing
- Fixed OTP flow failures on non-Vietnam installations
- Fixed saved driver credentials not showing in admin settings forms
- Fixed license state not clearing on plugin deactivate

## Version 1.0.0 — 2026-04-16

Initial public release.

### Features

- **7 built-in SMS drivers**: Twilio, Vonage (formerly Nexmo), AWS SNS, Plivo, Msg91, Fast2SMS, BulkSMSBD
- **OTP verification**: Phone verification with TTL, rate limiting, and attempt tracking
- **SMS templates**: Admin-editable templates with variable injection and character preview
- **Delivery logs**: Comprehensive SMS tracking with filters, retry, and export
- **Consent management**: STOP/START handling, opt-in/opt-out audit logs, GDPR erasure
- **Outbound webhooks**: Real-time delivery notifications with HMAC-SHA256 verification
- **Host integrations**: Ecommerce, Marketplace, Real Estate, Job Board, Car Manager, Hotel
- **Scheduled commands**: Automatic cleanup, retry, and purge tasks
- **GDPR compliance**: Data export, cascade delete, per-subject erasure, retention policies
- **42 languages**: English source + 41 machine-translated locales
- **Shared hosting support**: Works on cPanel, Plesk without queue workers
- **Role-based permissions**: Admin gating for all SMS features

### Known limitations

- Fast2SMS and Msg91 require DLT template registration (India regulation)
- BulkSMSBD supports only domestic SMS (Bangladesh)
- AWS SNS does not support delivery confirmation (marked as "Sent" only)
- Queue workers only supported on VPS/dedicated servers (not shared hosting)

### Breaking changes

None (initial release).

## Support

- **Documentation**: [docs.botble.com/sms-gateways](https://docs.botble.com/sms-gateways)
- **Issues**: Open a CodeCanyon support ticket
- **Feature requests**: Submit via CodeCanyon support
