# G Cube Salon — Frontend Regression Suite Addendum (Backend Contract Update)

**Target branch:** `test/frontend-regression-suite`  
**Base branch:** `main`  
**Backend commit reviewed:** `73caadbef59a2f0e0cb5844081bb239c757a904a`  
**Purpose:** Add regression coverage for the latest Spring Boot API changes. Run these alongside `FRONTEND_REGRESSION_TEST_PLAN.md`.

> These are test cases, not execution results. None are marked PASS. Record PASS / FAIL / BLOCKED only after running against the deployed backend.

## A. Authentication contract — role-specific current-user endpoints

| ID | Request / action | Expected result |
|---|---|---|
| AUTH-15 | Admin login, then GET `/api/v1/auth/me` | 200 with admin id, name and email. |
| AUTH-16 | Customer login, then GET `/api/v1/auth/customer/me` | 200 with current customer response. |
| AUTH-17 | Customer session calls GET `/api/v1/auth/me` | 403; customer must not be accepted as admin. |
| AUTH-18 | Admin session calls GET `/api/v1/auth/customer/me` | 403; admin must not be accepted as customer. |
| AUTH-19 | Anonymous request to either current-user endpoint | 401/403; no profile data. |
| AUTH-20 | Refresh customer dashboard | Frontend restores customer state using `/api/v1/auth/customer/me`, not the admin endpoint. |
| AUTH-21 | Refresh admin dashboard | Frontend restores admin state using `/api/v1/auth/me`. |
| AUTH-22 | Switch from admin login to customer login in the same browser | Previous role is not retained; only the newly authenticated role is active. |
| AUTH-23 | Logout using `POST /api/v1/auth/logout` | Session is invalidated; both protected role areas require authentication again. |
| AUTH-24 | Current-user request after logout | No stale cached user is displayed as authenticated. |

## B. Customer profile — name and phone

Backend contract: `GET /api/v1/customer/profile`, `PUT /api/v1/customer/profile`. Update payload includes both `name` and `phone`.

| ID | Request / action | Expected result |
|---|---|---|
| CPROF-01 | Load customer profile | Current customer's name and phone populate. |
| CPROF-02 | Update name and valid 10-digit Indian phone | 200; updated values display and persist after refresh. |
| CPROF-03 | Update only name while omitting phone | Request is rejected by validation; frontend sends the complete required payload. |
| CPROF-04 | Submit blank name | Validation error; no change saved. |
| CPROF-05 | Submit phone shorter/longer than 10 digits | Validation error; no change saved. |
| CPROF-06 | Submit phone beginning outside 6–9 | Validation error. |
| CPROF-07 | Submit non-numeric phone | Validation error. |
| CPROF-08 | Submit another customer's already-registered phone | Conflict/business error is shown; current profile remains unchanged. |
| CPROF-09 | Submit the customer's existing phone unchanged | Update succeeds; uniqueness check does not reject the customer's own number. |
| CPROF-10 | Submit name with surrounding whitespace | Backend trims the name; frontend displays normalized response. |
| CPROF-11 | Profile update API fails | Form retains safe user input and does not show false success. |
| CPROF-12 | Attempt to update another customer's profile | No customer ID is accepted from the client; only authenticated customer's profile changes. |

## C. Customer password change and session invalidation

Backend contract: `PUT /api/v1/customer/password`, JSON fields `currentPassword` and `newPassword`. Success returns HTTP 204 and logs out the current session.

| ID | Request / action | Expected result |
|---|---|---|
| CPWD-01 | Submit correct current password and valid new password (8–72 chars) | 204 No Content; UI reports success and moves to signed-out/login state. |
| CPWD-02 | Submit incorrect current password | Error shown; password and session remain unchanged. |
| CPWD-03 | Submit blank current password | Validation error. |
| CPWD-04 | Submit blank new password | Validation error. |
| CPWD-05 | Submit new password shorter than 8 characters | Validation error. |
| CPWD-06 | Submit new password longer than 72 characters | Validation error. |
| CPWD-07 | Submit same current and new password | Backend rejects; UI shows useful message. |
| CPWD-08 | Submit mismatched confirmation field | Frontend blocks request; no API call. |
| CPWD-09 | After successful change, call customer current-user endpoint with old session | 401/403; old session is not usable. |
| CPWD-10 | Login using old password | Authentication fails. |
| CPWD-11 | Login using new password | Authentication succeeds. |
| CPWD-12 | Refresh immediately after password-change success | Protected customer pages remain inaccessible until login again. |
| CPWD-13 | Password mutation without valid CSRF token | Rejected; no password change. |

## D. Admin profile contract

Backend contract: `GET /api/v1/auth/me`, `PUT /api/v1/auth/profile`. Update payload is `{ "name": "..." }`; email is not editable through this endpoint.

| ID | Request / action | Expected result |
|---|---|---|
| APROF-01 | Load profile as admin | Current admin name/email returned. |
| APROF-02 | Update valid name | 200 with updated admin response; name persists after refresh. |
| APROF-03 | Submit blank or whitespace-only name | 400 validation response; no change. |
| APROF-04 | Submit name shorter than 2 characters | 400 validation response. |
| APROF-05 | Submit name longer than 100 characters | 400 validation response. |
| APROF-06 | Submit name with surrounding spaces | Backend trims name; frontend uses returned normalized value. |
| APROF-07 | Attempt update while logged out | 401/403; no profile mutation. |
| APROF-08 | Customer session calls admin profile update | 403. |
| APROF-09 | Inspect response | No password hash or credentials are returned. |

## E. Admin customers endpoint

Backend contract: `GET /api/v1/admin/customers`.

| ID | Request / action | Expected result |
|---|---|---|
| ACUS-01 | Admin loads customer list | 200 array; records contain id, name, username, phone and createdAt. |
| ACUS-02 | No customers exist | Empty array; UI displays empty state. |
| ACUS-03 | Customer session requests admin customers | 403. |
| ACUS-04 | Anonymous request | 401/403. |
| ACUS-05 | Inspect each customer response | No password or password hash is exposed. |
| ACUS-06 | Load many customers | UI remains usable; ordering is newest created first as returned by API. |
| ACUS-07 | Customer endpoint unavailable | Error and retry state; no fabricated customer records. |

## F. Admin booking list contracts

Backend contracts:
- `GET /api/v1/admin/bookings` — all bookings.
- `GET /api/v1/admin/bookings/actionable` — PENDING and CONFIRMED only, ordered by appointment date/time ascending.
- `GET /api/v1/admin/bookings/pending`.
- `GET /api/v1/admin/bookings/date?date=YYYY-MM-DD`.

| ID | Request / action | Expected result |
|---|---|---|
| ABOOK-13 | Load all bookings | All statuses are available for history/management views. |
| ABOOK-14 | Load actionable bookings | Only PENDING and CONFIRMED are returned. |
| ABOOK-15 | Actionable list contains mixed statuses | REJECTED, CANCELLED and COMPLETED are excluded. |
| ABOOK-16 | Actionable list contains multiple dates/times | Sorted by appointment date then preferred time ascending. |
| ABOOK-17 | Load pending endpoint | Only PENDING bookings appear. |
| ABOOK-18 | Filter by valid ISO date | Only bookings on that date appear. |
| ABOOK-19 | Filter with malformed date | Controlled 400 response; UI shows validation/error state. |
| ABOOK-20 | Customer or anonymous requests any admin booking list | 403 or 401; no booking data exposed. |
| ABOOK-21 | Confirm/reject/complete a booking from a stale list | Backend response is authoritative; UI refreshes and does not assume success. |
| ABOOK-22 | Confirm a service whose duration is null | Admin must provide the real confirmed end time; frontend must not invent one. |

## G. Online booking toggle

Backend contract: `PATCH /api/v1/admin/salon/online-booking`, request body `{ "enabled": true|false }`. Public salon response includes `onlineBookingEnabled`.

| ID | Request / action | Expected result |
|---|---|---|
| OBOOK-01 | Admin enables online booking | 200; response has `onlineBookingEnabled: true`. |
| OBOOK-02 | Admin disables online booking | 200; response has `onlineBookingEnabled: false`. |
| OBOOK-03 | Reload public salon details after toggle | Public value matches saved setting. |
| OBOOK-04 | Value true | Customer booking route renders normal booking flow. |
| OBOOK-05 | Value false | Existing Booking Unavailable page renders with salon call action. |
| OBOOK-06 | Send missing/null enabled field | 400 validation response. |
| OBOOK-07 | Customer attempts admin toggle | 403. |
| OBOOK-08 | Toggle request fails | UI reverts/retains server-confirmed value and shows error; no optimistic false success. |
| OBOOK-09 | Toggle off, then directly submit customer booking API | Backend rejects; no booking is persisted. |

## H. Gallery API contract — multipart JSON part

Backend contract:
- Public `GET /api/v1/gallery` returns active images.
- Admin `GET /api/v1/admin/gallery` returns all images.
- Admin `POST /api/v1/admin/gallery` consumes multipart fields: `details` as a JSON part and `file` as the image part.
- Admin `PUT /api/v1/admin/gallery/{id}` updates metadata.
- Admin `PUT /api/v1/admin/gallery/{id}/image` consumes multipart field `file`.
- Admin `DELETE /api/v1/admin/gallery/{id}` deletes an image.

| ID | Request / action | Expected result |
|---|---|---|
| GAL-12 | Public gallery request | Only active images are returned. |
| GAL-13 | Admin gallery request | All gallery records, including inactive records, are returned. |
| GAL-14 | Customer/anonymous request to admin gallery endpoint | 403 or 401. |
| GAL-15 | Upload with JSON `details` part and `file` part | 201 Created; returned image appears in admin list. |
| GAL-16 | Upload details sent as ordinary form fields instead of JSON part | Request is rejected; frontend uses JSON Blob/application-json for `details`. |
| GAL-17 | Upload with missing `details` part | Controlled 400; no record created. |
| GAL-18 | Upload with missing `file` part | Controlled 400; no record created. |
| GAL-19 | Upload invalid file type/oversized file | Validation error; no false success. |
| GAL-20 | Replace image using multipart `file` field | 200; updated image URL appears after refresh. |
| GAL-21 | Replace image using wrong part name | Controlled error; current image remains. |
| GAL-22 | Update metadata | 200; updated title/caption/alt text and active state reflect server response. |
| GAL-23 | Delete gallery item | 204; item disappears after refresh. |
| GAL-24 | Delete/update nonexistent ID | Controlled 404; UI shows error. |
| GAL-25 | Inspect Axios request headers | Do not force global JSON Content-Type on multipart; browser must generate boundary. |
| GAL-26 | Gallery mutation without CSRF token | Rejected; no upload/update/delete occurs. |

## I. Service and category response contract

| ID | Request / action | Expected result |
|---|---|---|
| CAT-01 | Load public categories | Category response includes active status; inactive categories are not offered for new customer selection if backend filters them. |
| CAT-02 | Load admin categories | UI handles active/inactive status accurately where admin API supplies it. |
| SVC-13 | Create or edit service note | Note value is sent and returned correctly. |
| SVC-14 | Service has null duration | Null is preserved; no frontend default duration is substituted. |
| SVC-15 | Service has FIXED price | UI displays fixed amount. |
| SVC-16 | Service has FROM price | UI clearly labels starting price. |
| SVC-17 | Inactive service appears in old booking | Historical booking snapshot remains readable; do not replace it with current service values. |

## J. Release gate additions

- [ ] Admin and customer current-user endpoints are distinct and role-protected.
- [ ] Customer profile update sends both name and phone.
- [ ] Duplicate phone number is handled without losing entered form values.
- [ ] Successful customer password change invalidates the session and requires fresh login.
- [ ] Admin profile update matches `PUT /api/v1/auth/profile`.
- [ ] Admin customer list matches `GET /api/v1/admin/customers`.
- [ ] Admin booking all/actionable endpoints are used for the correct views.
- [ ] Actionable bookings exclude terminal statuses and preserve API ordering.
- [ ] Online-booking toggle uses PATCH body field `enabled`.
- [ ] Gallery upload sends JSON `details` part plus `file` part.
- [ ] Gallery replacement uses multipart field `file`.
- [ ] CSRF and role authorization are tested for every mutation/admin endpoint.
- [ ] All tests are executed against the same backend commit that will be deployed.

## K. Contract questions / observations to verify before release

1. The security configuration protects `/api/v1/auth/me` with ADMIN and `/api/v1/auth/customer/me` with CUSTOMER. Frontend auth bootstrap must call the correct endpoint for the active role; a generic current-user call is no longer valid for both roles.
2. Customer password change logs out the session in the controller after successful service execution. The frontend must clear cached customer state and redirect to login on HTTP 204.
3. The gallery controller expects `details` to deserialize from a JSON multipart part. A regular `FormData.append("details", JSON.stringify(...))` string may not carry the expected JSON media type; verify the frontend appends a JSON Blob with `type: "application/json"`.
4. The public gallery endpoint is explicitly permitted for GET; admin gallery routes are role-protected. Test both separately.
5. Confirm the deployed CORS configuration allows credentials and the exact frontend origin; browser cookie behavior must be tested over HTTPS.

## Execution record

| Field | Value |
|---|---|
| Backend commit under test | `73caadbef59a2f0e0cb5844081bb239c757a904a` |
| Frontend commit under test | |
| Environment / URLs | |
| Browser / device | |
| Tester / date | |
| Passed / failed / blocked | |
| Critical defects | |
| Release decision | GO / NO-GO |
