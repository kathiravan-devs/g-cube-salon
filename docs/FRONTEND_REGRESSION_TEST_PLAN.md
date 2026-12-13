# G Cube Salon — Frontend Regression Test Plan

Target branch: test/frontend-regression-suite
Base branch: main
Purpose: Pre-deployment manual regression coverage for the React/Vite frontend and Spring Boot API integration.

IMPORTANT: These test cases are written for execution against the deployed backend. They have not yet been executed. Mark each PASS / FAIL / BLOCKED and record environment, date, browser, and API base URL.

## 1. Release smoke tests

| ID | Test | Expected result |
|---|---|---|
| SMK-01 | Run npm run build | Production build completes. |
| SMK-02 | Run npm run lint | No blocking lint errors; record warnings separately. |
| SMK-03 | Open home page | No blank screen or uncaught console errors. |
| SMK-04 | Load public home/services/gallery/contact | API content loads; failures show useful states. |
| SMK-05 | Admin login | Admin dashboard opens and session persists. |
| SMK-06 | Open /admin/profile while logged out | Redirect to authentication. |
| SMK-07 | Open /customer/dashboard while logged out | Redirect to customer authentication. |
| SMK-08 | Logout then revisit protected route | Session is invalidated and access is denied. |
| SMK-09 | Test 375px, 768px and desktop widths | No horizontal overflow; controls remain usable. |

## 2. Public website

| ID | Test | Expected result |
|---|---|---|
| PUB-01 | Open Home, About, Services, Gallery and Contact | Each page renders and navigation works. |
| PUB-02 | Refresh each public route directly | SPA route resolves without server 404. |
| PUB-03 | Load services API | Active services/categories render correctly. |
| PUB-04 | Services API unavailable | Error/empty state appears; no crash. |
| PUB-05 | Load gallery | Active images render with useful alt text. |
| PUB-06 | Gallery empty or image URL broken | Empty/fallback state; layout remains intact. |
| PUB-07 | Load salon details | Phone, address, maps and social links use backend values. |
| PUB-08 | Click phone and map links | Correct dialer/map destination opens. |
| PUB-09 | Inspect external links | Correct destination; safe target behavior. |

## 3. Authentication and session

| ID | Test | Expected result |
|---|---|---|
| AUTH-01 | Admin login with valid credentials | Admin dashboard opens. |
| AUTH-02 | Admin login with invalid credentials | Clear error; no admin session. |
| AUTH-03 | Submit blank/invalid email | Validation prevents invalid submission. |
| AUTH-04 | Customer login with valid credentials | Customer destination/dashboard opens. |
| AUTH-05 | Customer login with invalid credentials | Clear error; no customer session. |
| AUTH-06 | Register valid customer | Account is created and expected next step occurs. |
| AUTH-07 | Register duplicate username/phone | Conflict shown; no duplicate account. |
| AUTH-08 | Refresh while authenticated | Session restored from current-user endpoint. |
| AUTH-09 | Admin opens customer-only route | Admin is not treated as customer. |
| AUTH-10 | Customer opens admin route | Access denied. |
| AUTH-11 | Logout from either role | Session and role state are cleared. |
| AUTH-12 | Expired session | Protected page redirects or shows verification state, not stale data. |
| AUTH-13 | Missing/invalid CSRF token on mutation | Backend rejects request; frontend handles error. |
| AUTH-14 | Switch between admin/customer login | Previous role state is cleared. |

## 4. Booking availability and customer booking

| ID | Test | Expected result |
|---|---|---|
| BOOK-01 | onlineBookingEnabled true | Booking flow is accessible to authenticated customer. |
| BOOK-02 | onlineBookingEnabled false | Existing Booking Unavailable page and salon call action appear. |
| BOOK-03 | Submit booking directly while online booking disabled | Backend rejects; no booking is saved. |
| BOOK-04 | Logged-out visitor opens /booking | Customer login, then return to intended booking destination. |
| BOOK-05 | Admin opens /booking | Admin cannot create customer booking. |
| BOOK-06 | Load selectable services | Only active services appear. |
| BOOK-07 | Choose FIXED price service | Correct fixed price is shown. |
| BOOK-08 | Choose FROM price service | Clearly shown as starting price, not final guaranteed price. |
| BOOK-09 | Choose service with null duration | UI does not invent duration/end time. |
| BOOK-10 | Load business hours | Correct weekday/open/close/closed values appear. |
| BOOK-11 | Select closed day | Booking cannot be submitted. |
| BOOK-12 | Select time before opening | Frontend/backend rejects. |
| BOOK-13 | Select time at/after closing | Frontend/backend rejects. |
| BOOK-14 | Select time within opening hours | Time is described as preferred/requested, not guaranteed. |
| BOOK-15 | Select past date/time | Frontend/backend rejects. |
| BOOK-16 | Submit valid booking | Exactly one PENDING booking is created. |
| BOOK-17 | Submit duplicate pending request for same customer/date/time | Duplicate is blocked/rejected. |
| BOOK-18 | Omit required service/date/time | Validation; no persisted request. |
| BOOK-19 | Submit customer note | Note is persisted and shown where supported. |
| BOOK-20 | API validation/network failure | Clear error; entered form data retained safely. |
| BOOK-21 | Retry after uncertain network failure | No silent duplicate booking. |

## 5. Customer dashboard

| ID | Test | Expected result |
|---|---|---|
| CUST-01 | Open dashboard | Current customer's own details appear. |
| CUST-02 | Load profile | Name and phone populate correctly. |
| CUST-03 | Update valid name/phone | Changes persist after refresh. |
| CUST-04 | Submit invalid/blank profile fields | Validation; no data change. |
| CUST-05 | Attempt another customer's profile/booking ID | Backend denies access; no data leakage. |
| CUST-06 | Load booking history | Only current customer's bookings appear. |
| CUST-07 | PENDING booking | Correct status and explanation. |
| CUST-08 | CONFIRMED booking | Confirmed details and admin-confirmed times appear. |
| CUST-09 | REJECTED/CANCELLED/COMPLETED booking | Correct status and explanation. |
| CUST-10 | Booking has admin note | Note appears in booking details. |
| CUST-11 | Cancel own pending booking | Confirmation required; status updates after success. |
| CUST-12 | Dismiss cancellation confirmation | No cancellation request sent. |
| CUST-13 | Cancel unsupported terminal/confirmed booking | UI prevents it and directs customer to salon as appropriate. |
| CUST-14 | Cancel another customer's booking | Backend denies access. |
| CUST-15 | Change password with correct current password | Password changes and expected session behavior occurs. |
| CUST-16 | Change password with wrong current password | Error; password unchanged. |
| CUST-17 | New and confirmation passwords differ | Client validation blocks submission. |
| CUST-18 | Login with old password after change | Login fails. |
| CUST-19 | Login with new password after change | Login succeeds. |

## 6. Admin dashboard and bookings

| ID | Test | Expected result |
|---|---|---|
| ADM-01 | Open dashboard | Statistics and recent actionable bookings load. |
| ADM-02 | No bookings | Empty state and zero counts render. |
| ADM-03 | Load actionable bookings | Pending and confirmed shown; terminal statuses excluded. |
| ADM-04 | Open booking details | Correct customer/service/date/time/price/notes appear. |
| ADM-05 | Confirm pending booking | Backend status becomes CONFIRMED; UI refreshes. |
| ADM-06 | Reject pending booking | Backend status becomes REJECTED; UI refreshes. |
| ADM-07 | Complete confirmed booking | Backend status becomes COMPLETED; UI refreshes. |
| ADM-08 | Repeat invalid state transition | Backend rejects; stale UI refreshes. |
| ADM-09 | Confirm service with duration | End time follows backend rules. |
| ADM-10 | Confirm service with null duration | Admin supplies confirmed end time; no invented duration. |
| ADM-11 | Booking action API fails | Error shown; UI does not falsely show success. |
| ADM-12 | Filter bookings by date | Correct date results; local date handling is correct. |

## 7. Admin services

| ID | Test | Expected result |
|---|---|---|
| SVC-01 | Load admin services | Active and inactive services appear. |
| SVC-02 | Load categories | Valid categories appear in form. |
| SVC-03 | Create valid service | Created service appears. |
| SVC-04 | Missing name/category/price | Validation blocks save. |
| SVC-05 | Invalid or non-positive price | Validation/backend rejects. |
| SVC-06 | Create FIXED and FROM price types | Correct type persists and displays. |
| SVC-07 | Create service with null duration | Null remains null; no default duration. |
| SVC-08 | Edit service | Changes persist after refresh. |
| SVC-09 | Deactivate service | Hidden from public list but retained for historical bookings. |
| SVC-10 | Reactivate service | Service becomes publicly available. |
| SVC-11 | Search/filter services | Results match query and filters. |
| SVC-12 | API failure during mutation | Clear error; no false success. |

## 8. Admin customers

| ID | Test | Expected result |
|---|---|---|
| CUS-01 | Load customer list | Customer records appear. |
| CUS-02 | Search by name | Matching customers appear. |
| CUS-03 | Search by username/phone | Matching customers appear. |
| CUS-04 | Search no match | Clear empty result. |
| CUS-05 | Open customer details | Correct customer details appear. |
| CUS-06 | Customer API failure | Error/retry state; no crash. |

## 9. Gallery management

| ID | Test | Expected result |
|---|---|---|
| GAL-01 | Load admin gallery | Active/inactive records appear. |
| GAL-02 | Upload valid image and metadata | Multipart upload succeeds; image appears after refresh. |
| GAL-03 | Upload unsupported file type | Rejected with clear error. |
| GAL-04 | Upload oversized file | Backend limit communicated; no false success. |
| GAL-05 | Omit required alt text/category/file | Validation blocks upload. |
| GAL-06 | Omit optional title/caption | Backend behavior matches DTO constraints. |
| GAL-07 | Replace image | New image appears; old asset cleanup behaves as designed. |
| GAL-08 | Delete image | Confirmation required; record disappears after success. |
| GAL-09 | Toggle active state | Public gallery shows active images only. |
| GAL-10 | Broken Cloudinary URL | Preview fallback works. |
| GAL-11 | Inspect multipart request | Axios/browser supplies multipart boundary; no global JSON Content-Type. |

## 10. Salon settings and business hours

| ID | Test | Expected result |
|---|---|---|
| SET-01 | Load salon settings | Current backend values populate form. |
| SET-02 | Update salon name/contact/location | Valid changes persist after reload. |
| SET-03 | Invalid phone/rating/URL | Validation/backend rejects. |
| SET-04 | Toggle online booking | Public booking route follows setting. |
| SET-05 | Save complete seven-day schedule | All weekly hours persist. |
| SET-06 | Mark day closed | Closed day saved with null opening/closing times. |
| SET-07 | Reopen day | Admin must enter real hours; no assumed defaults. |
| SET-08 | Open day with missing time | Validation blocks save. |
| SET-09 | Close time earlier than/equal to open time | Validation/backend rejects. |
| SET-10 | Incomplete seven-day schedule | Backend rejects. |
| SET-11 | Duplicate/missing weekdays | Backend rejects. |
| SET-12 | Change business hours then book | Booking API validates against updated hours. |

## 11. Admin profile

| ID | Test | Expected result |
|---|---|---|
| PROF-01 | Open /admin/profile | Current admin name/email load. |
| PROF-02 | Edit and save name | Name persists in backend. |
| PROF-03 | Cancel edit | Unsaved changes discarded. |
| PROF-04 | Submit blank/whitespace name | Validation rejects. |
| PROF-05 | Name shorter than 2 or longer than 100 | Validation rejects. |
| PROF-06 | Refresh after update | Updated name remains. |
| PROF-07 | Email field | Remains read-only. |
| PROF-08 | Profile API failure | Error and retry work without full-page reload. |

## 12. Security and API contracts

| ID | Test | Expected result |
|---|---|---|
| SEC-01 | Anonymous request to admin API | 401/403; no protected data. |
| SEC-02 | Customer request to admin API | 403. |
| SEC-03 | Admin request to customer-only API | 403. |
| SEC-04 | Mutation without valid CSRF token | Backend rejects. |
| SEC-05 | Malformed JSON | Controlled 400; safe UI error. |
| SEC-06 | Invalid IDs/path parameters | Controlled 400/404. |
| SEC-07 | Backend 500 | Generic user-safe error; no stack trace. |
| SEC-08 | Inspect API responses | No password/passwordHash returned. |
| SEC-09 | Customer ownership checks | Customer can access only own profile/bookings. |
| SEC-10 | Admin route/API protection | Non-admin role is denied. |

## 13. Responsive, accessibility and resilience

| ID | Test | Expected result |
|---|---|---|
| UX-01 | Keyboard-only navigation | All controls reachable and operable. |
| UX-02 | Labels and errors | Inputs labelled; errors announced appropriately. |
| UX-03 | Double-click submit | Duplicate requests prevented where appropriate. |
| UX-04 | Slow network | Loading states remain visible. |
| UX-05 | Network interruption | Clear error; safe form values retained. |
| UX-06 | Long names/emails/notes | Text wraps without layout overflow. |
| UX-07 | Mobile sidebar | Open/close/overlay/navigation work. |
| UX-08 | Mobile forms/cards | Controls readable and tappable. |
| UX-09 | Refresh nested routes | Production host serves React app fallback, not 404. |
| UX-10 | Production environment | Correct API URL; no accidental localhost endpoint. |

## 14. Deployment checklist

- [ ] Set production VITE_API_BASE_URL before frontend build.
- [ ] Backend CORS allows exact frontend origin and credentials.
- [ ] Session cookie settings support deployed origin arrangement (Secure, SameSite, domain/path).
- [ ] HTTPS enabled for frontend and backend.
- [ ] CSRF cookie/header names match backend configuration.
- [ ] Production database migrations complete.
- [ ] Cloudinary and other secrets remain backend-only.
- [ ] No credentials, tokens, private keys or local database URLs committed.
- [ ] SPA fallback/rewrite configured for React Router.
- [ ] Run smoke tests against staging before switching traffic.
- [ ] Keep rollback build and database backup/restore plan.

## 15. Execution record

| Field | Value |
|---|---|
| Build/version/commit | |
| Environment | |
| Frontend URL | |
| Backend URL | |
| Browser/device | |
| Tester/date | |
| Passed / failed / blocked | |
| Critical defects | |
| Deployment decision | GO / NO-GO |

Release rule: Do not deploy if login/session, role protection, booking create/cancel/confirm, online-booking toggle, business-hours validation, gallery upload, or production CORS/CSRF checks fail.
