# Security Specification for Cloud Firestore

## 1. Data Invariants
- **Catch-All Default Deny**: All paths default to denying read and write unless explicitly granted.
- **Admin Immunity & Scope**: Full write permissions on published content (blogs, services, procedures, FAQs, testimonials, site settings, media, admin profiles) are restricted to verified administrators (`digiexplodeai9@gmail.com` or documents in `/admins/{uid}`).
- **Public Content Transparency**: Published website content (`site_settings`, `blogs`, `services`, `procedures`, `faqs`, `testimonials`, `media`) can be read publicly without requiring user authentication.
- **Appointment & Enquiry Invariant**:
  - Anyone (even unauthenticated patients) can create consultation enquiries (`/enquiries/{enquiryId}`) with strict schema and length validation.
  - No client can read or modify existing enquiries unless they are an authenticated Admin (`isAdmin()`), protecting patient privacy and HIPAA/health data invariants.
  - Enquiries cannot have unexpected ghost fields (strict property validation).
- **ID Hardening**: All collection IDs must pass `isValidId(id)` checking alphanumeric length and characters.
- **Immutable Keys**: Enquiries cannot have their `createdAt` modified after creation.

## 2. The "Dirty Dozen" Vulnerability Test Payloads
1. **Unauthenticated Blog Delete**: Anonymous delete to `/blogs/blog-1` -> Expected: PERMISSION_DENIED.
2. **Non-Admin Blog Write**: Authenticated standard user attempting `setDoc` to `/blogs/hacked` -> Expected: PERMISSION_DENIED.
3. **Ghost Field Injection in Enquiry**: Creating enquiry with `{ name: 'John', phone: '123', status: 'new', createdAt: '...', ghostField: true }` -> Expected: PERMISSION_DENIED.
4. **ID Poisoning Attack**: Writing to `/enquiries/..%2F..%2Fsysadmin` -> Expected: PERMISSION_DENIED.
5. **Unauthorized Enquiry Snooping**: Standard user running `getDoc` or `getDocs` on `/enquiries` -> Expected: PERMISSION_DENIED.
6. **Enquiry Status Tampering**: Unauthenticated client attempting `updateDoc` on `/enquiries/enq-1` to mark status as "completed" -> Expected: PERMISSION_DENIED.
7. **Email Spoofing Admin Attack**: User signing in with unverified email `digiexplodeai9@gmail.com` (`email_verified: false`) -> Expected: PERMISSION_DENIED.
8. **Admin Self-Escalation**: Normal user attempting write to `/admins/{theirUid}` to grant themselves Admin role -> Expected: PERMISSION_DENIED.
9. **Oversized String Payload (Denial of Wallet)**: Submitting an enquiry with a 500KB message string -> Expected: PERMISSION_DENIED.
10. **Site Settings Override by Public User**: Overwriting `/site_settings/general` -> Expected: PERMISSION_DENIED.
11. **Overwriting Existing Enquiry**: Attempting to overwrite an existing enquiry document without admin privileges -> Expected: PERMISSION_DENIED.
12. **System Catch-All Read**: Attempting to query an arbitrary collection `/secret_keys/{id}` -> Expected: PERMISSION_DENIED.
