# MytelPay Crawled Unified Corpus

- Crawl date: 2026-05-21
- Source domain: https://mytelpay.com.mm
- Crawl mode: SPA rendered (hash routes)
- Language observed: Myanmar (primary) and English (selected sections)
- Note: This unified file merges all newly crawled artifacts for RAG ingestion.

---

## Part A - SPA Crawl Summary

# MytelPay SPA Crawl Summary

- Crawl date: 2026-05-21
- Source domain: https://mytelpay.com.mm
- Crawl mode: SPA rendered (hash routes)
- Language observed: Myanmar (primary) and English (on selected sections/pages)

## 1) Home
- URL: https://mytelpay.com.mm/
- Resolved route: https://mytelpay.com.mm/#/
- Page title: MytelPay

### Main content (condensed)
- Hero positioning:
  - MytelPay mobile wallet for Myanmar, focusing on convenience and security.
  - Scale highlights: users, partner banks, agents, service capabilities, merchant ecosystem.
- Core services:
  - Money transfer
  - QR payment
  - Bill payment
  - Game card purchase
  - Top-up
  - Cash-in from cards and partner banking/payment rails (examples shown: Visa/Master, AYA, KBZ, CB, MPU, 123 service)
- Usage categories shown:
  - Top-up and data
  - Internet bills
  - Transfers
  - Bills
  - Game & gift cards
  - Loan repayment
  - Entertainment/TV
  - E-commerce
  - Travel tickets
  - Tax and government bill services
  - Donations
  - Education
- Promotions section present with dated campaign posts.
- Onboarding section:
  - Download app
  - Register
  - Cash-in
- Agent finder module is present and contains a very large list of physical agents/addresses.

### Language note
- The home route content is primarily in Myanmar language, with some English terms mixed in (for example: E-Commerce, merchant/operator labels).

---

## 2) Terms & Conditions
- URL: https://mytelpay.com.mm/#/terms-condition
- Resolved route: https://mytelpay.com.mm/#/terms-condition
- Page title: MytelPay

### Main content (condensed)
- Intro and mission context for MytelPay in Myanmar.
- Formal Terms and Conditions content in Myanmar language.
- Major sections observed:
  - Eligibility requirements
  - Definitions (agent, user, fees, KYC, merchant, OTP/PIN, services, etc.)
  - Service usage and account levels (Level 1/2/3)
  - Registration and data accuracy responsibilities
  - AML/CFT and compliance obligations
  - Transaction limits and balance controls
  - Transaction processing and customer responsibilities
  - Fees and fee-change notifications
  - Security code responsibilities and account protection
  - Device loss handling
  - Security/software/hardware risk disclaimers
  - Data disclosure and legal/regulatory disclosures
  - Rights, liabilities, indemnities, and liability limitations

### Language note
- The body of legal text is mostly in Myanmar language.

---

## 3) Privacy Policy
- URL: https://mytelpay.com.mm/#/privacy
- Resolved route: https://mytelpay.com.mm/#/privacy
- Page title: MytelPay

### Main content (condensed)
- A structured privacy policy page with clear English sectioning.
- Effective date: 09 June 2019
- Last updated: 22 December 2025

### Sections detected
1. Who we are
2. Scope of this Privacy Policy
3. Information we collect
   - Information you provide
   - Transaction and service information
   - Device and technical information
   - Biometric and location data
4. How we use your information
5. Legal basis and regulatory compliance
6. Information sharing and disclosure
7. International data transfers
8. Data security
9. Data retention
10. Your rights and choices
11. Children's privacy
12. Third-party links
13. Changes to this Privacy Policy

### Language note
- Privacy body content is largely English.
- Footer and some surrounding UI text include Myanmar language.

---

## 4) Guideline
- URL: https://mytelpay.com.mm/#/guideline
- Resolved route: https://mytelpay.com.mm/#/guideline
- Page title: MytelPay

### Main content (condensed)
- Guideline categories visible in Myanmar language:
  - Account registration
  - General guidelines
  - Bill payment
  - Cash-in/cash-out
  - Transfer
- Multiple cards show placeholders such as COMING SOON.
- A specific line observed: KBZ Mobile Banking transfer.

### Language note
- Mostly Myanmar language content.

---

## 5) FAQ
- URL: https://mytelpay.com.mm/#/faq
- Resolved route: https://mytelpay.com.mm/#/faq
- Page title: MytelPay

### Main content (condensed)
- FAQ landing with category tabs (Myanmar):
  - General
  - Cash-in
  - Top-up
  - Transfer
  - FTTH bill payment
  - Game card purchase
- Sample questions observed:
  - How to upgrade account level (KYC)?
  - Can I register MytelPay with other operators?
  - How to resolve account lock?
  - How to open a MytelPay account?
  - What is MytelPay?

### Language note
- FAQ content is primarily Myanmar language.

---

## 6) About Us
- URL: https://mytelpay.com.mm/#/about-us
- Resolved route: https://mytelpay.com.mm/#/about-us
- Page title: MytelPay

### Main content (condensed)
- English-first corporate content:
  - About Us
  - Our Story (launched June 2019 by Mytel)
  - Mission & Vision
  - Mission: improve quality of life for people in Myanmar
  - Vision: be the leading digital payment platform in Myanmar
  - Closing value line: one ecosystem with multiple apps

### Language note
- About page core sections are in English.
- Footer includes Myanmar language blocks.

---

## Shared footer/contact block observed on multiple routes
- Company: Mytel Wallet International Myanmar Co, LTD
- Address: No. 61-63, Zoological Garden Road, Yangon (Myanmar text variant is also shown)
- Hotline: 09688000999 or 999
- Business email: mytelpay_business@mytel.com.mm

## Crawl caveats
- This was extracted from rendered SPA routes, not static HTML source.
- The home route contains a very large dynamic agent directory; this summary intentionally condenses that section to keep the document usable.
- Language switch UI was not explicitly exposed as a clear toggle during this crawl session; multilingual output was captured based on what each route rendered by default.

## RAG-ready Legal Corpus (Detailed)

For RAG ingestion, detailed legal extracts are included below in this unified file.

Recommended indexing hints:
- Chunk size: 800-1200 chars for legal text.
- Keep heading hierarchy in metadata fields (`section`, `subsection`, `source_url`).
- Store language tag per chunk (`my`, `en`, or `mixed`) for bilingual retrieval.

---

## Part B - Terms & Conditions (Detailed)

# MytelPay Terms & Conditions (Detailed SPA Extract)

- Source URL: https://mytelpay.com.mm/#/terms-condition
- Crawl date: 2026-05-21
- Extraction mode: SPA rendered content
- Page title: MytelPay
- Language: Myanmar (legal body), with some English labels

## Headings Detected
- Terms of Condition
- Vision & Mission
- စည်းမျဉ်းစည်းကမ်းများ

## Detailed Legal Structure (RAG-ready)

### Intro / Vision & Mission
- MytelPay positioned as Myanmar digital payment wallet launched in June 2019 by Mytel.
- Core promise: mobile-based access to financial/payment services and broad daily-life payment utility.

### 1) Eligibility
- Users must be legally eligible.
- Individuals: minimum age 18, or legal guardian consent for minors.
- Organizations: must be duly formed/operating under Myanmar law.

### 2) Definitions (core terms)
- Includes formal definitions for: affiliate entities, agreement, agents, business day, Central Bank, CDD, complaints, users, fees, KYC, merchant, account tiers, MytelPay account/application, OTP, PIN/security codes, fee schedule, service, system, transaction.

### 3) Use of MytelPay Services
- Supported actions include cash-in, cash-out, transfers, bill payment, merchant payment, top-up.
- Registration requires phone number and KYC identity details.
- Tier model referenced (Level 1/2/3) with progressively stricter identity/business verification.
- User warrants accuracy and freshness of provided data.
- Provider may request additional evidence at any time for AML/CFT compliance.

### 4) Usage Limits
- Explicit daily/monthly transaction limits and max balance caps by account level.
- If incoming value exceeds allowable limits, excess may be rejected/reversed or held per policy/regulatory rules.

### 4.1) Account Tier Limits (Extracted Values)
- Level 1 (individual):
  - KYC/CDD: ID evidence required on request (NRC preferred; driver's license/passport alternative).
  - Daily transaction limit: MMK 100,000
  - Monthly transaction limit: MMK 2,500,000
  - Maximum wallet balance: MMK 400,000
- Level 2 (individual):
  - KYC/CDD: SIM registration or ID verification (NRC preferred; driver's license/passport alternative).
  - Daily transaction limit: MMK 1,000,000
  - Monthly transaction limit: MMK 25,000,000
  - Maximum wallet balance: MMK 2,000,000
- Level 3 (registered business/legal entity):
  - KYC/CDD: business registration + supporting account/business documents.
  - Daily transaction limit: MMK 2,000,000
  - Monthly transaction limit: MMK 50,000,000
  - Maximum wallet balance: MMK 20,000,000

### 4.2) Limit Handling Rules
- If an incoming transaction causes balance or throughput to exceed permitted thresholds, value may be rejected/reversed to source.
- If source reversal cannot be completed immediately, value may be held/handled per provider policy and applicable regulations.

### 5) Transaction Processing
- User authorizes transaction records and instructions linked to account credentials.
- Processing may be delayed/failed due to system/network/partner dependency.
- Provider may request identity confirmation or reject/suspend instructions under defined risk/compliance conditions.
- User is responsible for monitoring balances and transaction logs.

### 6) Fees
- Fees are applied per published fee schedule.
- Fee changes may be notified in advance subject to regulatory/emergency constraints.
- Provider may debit account for valid service fees and related liabilities.

### 7) Security Codes (OTP/PIN)
- User is fully responsible for secrecy and protection of credentials.
- Any suspected compromise requires immediate report/reset action.
- Unauthorized usage risk is shifted to user where account security duties are breached.

### 8) Device Loss
- If device is lost, user should reinstall app on new device and contact support if compromise is suspected.

### 9) Software/Hardware and Security Environment
- User bears responsibility for compatible devices/software and malware-free environment.
- Service provider may update platform components without guaranteeing compatibility with every user setup.

### 10) Data Disclosure and Information Use
- User consents to disclosures for operations, settlement, compliance, risk/fraud controls, support, legal orders, investigations, and market/service operations.
- Includes intra-group and authorized third-party processing.

### 11) User Rights, Responsibilities, Warranties
- User accountable for account operations done with their credentials/device context.
- Prohibits unlawful usage, fraud, AML/CFT violations.
- Provider retains rights to suspend/refuse/report suspicious activity.

### 12) Provider Rights and Operational Discretion
- Provider may modify/suspend service features and communication channels.
- Provider may keep records and monitor communications for lawful/security/quality purposes.

### 13) Limitation of Liability
- Broad exclusion/limitation for indirect, consequential, technical/network, third-party, force-majeure, and user-input errors.
- Liability carve-outs generally tied to severe negligence/intent as applicable.

### 14) Force Majeure
- Performance delays/failures due to events beyond control do not constitute breach.

### 15) Indemnity
- User indemnifies provider/group/partners for losses arising from user misuse, violation, or third-party claims connected to user actions.

### 16) Suspension (user/account state)
- Service access can be restricted if required information/KYC is missing or obligations are unmet.

### 17) Termination by Provider
- May terminate/suspend for inactivity, invalid info, suspicious behavior, death/incapacity, policy/legal grounds.

### 18) Termination by User
- User must follow formal closure process and clear remaining balance handling rules.
- App uninstall alone does not equal account closure.

### 19) Complaint / Dispute Handling
- Complaint windows, required evidence, and handling timelines are defined.
- Escalation and formal dispute path are provided.

### 20) Refund Rules
- Refund eligibility conditions are specified.
- Merchant-related disputes, system errors, unauthorized activity, and evidence requirements are covered.

### 21) Intellectual Property
- Trademarks/content/app assets reserved by provider/licensors.
- User gets limited non-commercial usage rights unless otherwise authorized.

### 22) Changes to Terms
- Terms may be updated; continued use implies acceptance of updated terms.

### 23) General Provisions
- Governing law: Myanmar law.
- Notices can be delivered electronically.
- Dispute resolution references arbitration in Yangon under Myanmar arbitration framework.
- Assignment, severability, waiver, and representation clauses included.

### 24) Data Policy Cross-reference
- Mentions information-sharing/transfer across corporate ecosystem/partners in line with policy and service operations.

## High-value Keywords for Retrieval
- KYC, CDD, AML, CFT, OTP, PIN, complaint handling, refund, force majeure, arbitration, termination, fee schedule, account levels, transaction limits.

## Contact/Compliance Context Mentioned on Page
- Customer care hotline references include 999 and 09688000999.
- Provider legal entity appears as Mytel Wallet International Myanmar Co, LTD.

---

## Part C - Privacy Policy (Detailed)

# MytelPay Privacy Policy (Detailed SPA Extract)

- Source URL: https://mytelpay.com.mm/#/privacy
- Crawl date: 2026-05-21
- Extraction mode: SPA rendered content
- Page title: MytelPay
- Language: English policy body + Myanmar UI/footer text

## Headings Detected
- ကိုယ်ရေးအချက်အလက်မူဝါဒ
- 1. Who we are
- 2. Scope of this Privacy Policy
- 3. Information we collect
- 3.1 Information you provide
- 3.2 Transaction and service information
- 3.3 Device and technical information
- 3.4 Biometric and location data
- 4. How we use your information
- 5. Legal basis and regulatory compliance
- 6. Information sharing and disclosure
- 7. International data transfers
- 8. Data security
- 9. Data retention
- 10. Your rights and choices
- 11. Children’s privacy
- 12. Third-party links
- 13. Changes to this Privacy Policy

## Full Policy Text (Raw Extract)

ကိုယ်ရေးအချက်အလက်မူဝါဒ

Effective date: 09 June 2019
Last updated: 22 December 2025

1. Who we are

"MytelPay" is the brand name of Mytel Wallet International Myanmar Co, LTD ("Company", "we", "us", or "our"). MytelPay provides mobile wallet and related payment services in Myanmar and is listed by the Central Bank of Myanmar (CBM) as a Mobile Financial Services provider.

Registered Office:
No. (61-63), Zoological Garden Road, Dagon Township, Yangon, Myanmar

Support Email: mytelpay.teamcare@gmail.com
Phone: +95 9 694 880634

2. Scope of this Privacy Policy

This Privacy Policy explains how we collect, use, disclose, store, and protect your information when you use the MytelPay mobile application, our websites, and related services.

This Policy does not apply to third-party services (such as banks, merchants, billers, or telecom operators) that may be linked or integrated with MytelPay. Their own privacy policies apply.

3. Information we collect
3.1 Information you provide
Mobile phone number and account registration details
Profile information (name, date of birth, address, if provided)
Customer support communications
Identity verification (KYC) information, including national ID or passport details, ID images, and selfie/liveness checks, where required by law

3.2 Transaction and service information
Wallet account identifiers
Transaction history (transfers, payments, top-ups, bill payments)
Dates, amounts, and transaction references

3.3 Device and technical information
Device model, operating system, app version
IP address, network information, crash and performance logs
Authentication logs such as OTP verification

3.4 Biometric and location data
You may use device-based biometric authentication (such as fingerprint or Face ID) for convenience. Biometric data is managed by your device operating system and is not stored by MytelPay.

Location information is collected only if you grant permission and is used for security, fraud prevention, and service availability.

4. How we use your information
To provide and operate MytelPay services
To verify identity and comply with KYC, AML, and CFT regulations
To process transactions and maintain wallet accounts
To prevent fraud, abuse, and security incidents
To provide customer support and resolve disputes
To comply with legal and regulatory obligations

5. Legal basis and regulatory compliance
We process personal data to perform our contract with you, to comply with applicable laws and regulations (including CBM requirements), and to pursue legitimate interests such as securing our platform and preventing fraud.

6. Information sharing and disclosure
We do not sell your personal information. We may share information only in the following circumstances:
With service providers who support our operations under strict confidentiality
With banks, merchants, billers, and partners to complete transactions you request
With regulators or law enforcement when required by law
Within our corporate group for operational and security purposes
In connection with a merger, acquisition, or business restructuring

7. International data transfers
Your information may be processed in Myanmar and, where necessary, in other countries where our service providers or infrastructure are located. Appropriate safeguards are applied to protect your data.

8. Data security
We implement reasonable administrative, technical, and physical safeguards to protect your information, including encryption in transit, access controls, and security monitoring.

9. Data retention
We retain personal information only for as long as necessary to provide services, comply with legal and regulatory obligations, resolve disputes, and enforce agreements.

10. Your rights and choices
Subject to applicable law, you may request access to, correction of, or deletion of your personal data. Some information may need to be retained to comply with legal requirements.

You can manage app permissions (such as location or camera access) through your device settings.

11. Children's privacy
MytelPay is not intended for use by children. Minors may use the service only with the consent and involvement of a parent or legal guardian, in accordance with applicable laws.

12. Third-party links
Our services may contain links to third-party websites or services. We are not responsible for their privacy practices.

13. Changes to this Privacy Policy
We may update this Privacy Policy from time to time. Any changes will be published on our official website and effective upon posting.

## Key Retrieval Items
- Effective date: 09 June 2019
- Last updated: 22 December 2025
- Legal entity: Mytel Wallet International Myanmar Co, LTD
- Regulatory context: Central Bank of Myanmar (CBM), KYC, AML, CFT
- Data classes: identity, transaction, technical, biometric-device integration, location
- Security controls: encryption in transit, access control, monitoring
- User rights: access, correction, deletion (subject to legal retention obligations)

---

## Part D - Account Limits by Tier

# MytelPay Account Limits by Tier (RAG Extract)

- Source page: https://mytelpay.com.mm/#/terms-condition
- Crawl date: 2026-05-21
- Extraction mode: SPA rendered legal text
- Purpose: focused corpus for account-limit retrieval

## Tier Limits (Structured)

| Tier | User type | KYC/CDD requirement | Daily limit (MMK) | Monthly limit (MMK) | Max balance (MMK) |
|---|---|---|---:|---:|---:|
| Level 1 | Individual | ID evidence when requested (NRC preferred; DL/passport alternative) | 100,000 | 2,500,000 | 400,000 |
| Level 2 | Individual | SIM registration or ID verification (NRC preferred; DL/passport alternative) | 1,000,000 | 25,000,000 | 2,000,000 |
| Level 3 | Registered business/legal entity | Business registration + supporting account/business documents | 2,000,000 | 50,000,000 | 20,000,000 |

## Normalized Retrieval Phrases
- Level 1 daily transaction limit = MMK 100,000
- Level 1 monthly transaction limit = MMK 2.5 million
- Level 1 max wallet balance = MMK 400,000
- Level 2 daily transaction limit = MMK 1,000,000
- Level 2 monthly transaction limit = MMK 25,000,000
- Level 2 max wallet balance = MMK 2,000,000
- Level 3 daily transaction limit = MMK 2,000,000
- Level 3 monthly transaction limit = MMK 50,000,000
- Level 3 max wallet balance = MMK 20,000,000

## Rule Notes from Terms
- If an incoming amount would exceed permitted limit/balance, transaction value may be rejected or reversed to source.
- If reversal to source is not immediately possible, value may be handled/held under provider policy and applicable regulation.

---

## Part E - Deep Crawl Addendum (FAQ + Promotions + Operational Clauses)

- Crawl date: 2026-05-21
- Scope: deeper pass on FAQ expansion states, promotion detail routes, and precise legal timing/ops clauses for RAG retrieval.

### E1) FAQ (Expanded Answers Captured)

Source route: `https://mytelpay.com.mm/#/faq`

Detected FAQ categories (English rendering):
- General
- Cash In
- Top Up
- Transfer money
- FTTH bill payment
- Buying Game Cards

Expanded Q/A captured:

1. Q: How to update KYC?
  - A: Click `Verify Now` and fill requested information in-app.

2. Q: Can we register MytelPay account with other operators?
  - A: Yes, account registration is supported with other operators.

3. Q: How to solve your locked account?
  - A: Contact MytelPay Call Center (`999` or `09688000999`) and provide correct information; reset support is stated to be handled quickly.

4. Q: How to join MytelPay?
  - A: Download from App Store / Play Store or direct link `https://onelink.to/mytelpayeuv2`.
  - Registration steps shown:
    - Step 1: Create/Activate new account
    - Step 2: Fill phone number, full name, date of birth
    - Step 3: Enter verification code
    - Step 4: Set and confirm PIN
    - Step 5: Registration successful

5. Q: What is MytelPay?
  - A: Presented as a "super app" for daily payments and utilities.
  - Key value bullets shown:
    - Free cash-in for wallet account
    - Account-to-account and account-to-non-account transfer
    - Top-up and discounted pin code purchase
    - Fast utility bill payment
    - Cash-out via find-store/agent function

### E2) Promotions (Deep Route Crawl)

Base route: `https://mytelpay.com.mm/#/` and promotion detail routes under `#/post/promotions/*`

Detected featured promotion links:
- `#/post/promotions/121eab5a-7e59-46cc-b7c0-ed4783fcb000`
- `#/post/promotions/e4398a06-63c5-4036-974c-1cc94abacb8a`
- `#/post/promotions/89d0d0d1-8500-4f09-b50d-c9c715e30361`
- `#/post/promotions/362f9d98-f3fe-4b28-9a80-32c6415f9e2b`

Promotion details captured:

1. Title: "MytelPay Thingyan Splash Deals Are Here"
  - Timestamp shown: `26-04-07 09:50:34`
  - Message focus: QR scan reward campaign for MytelPay 2.0 / v5.0.3 users.
  - External link shown: `https://onelink.to/mytelpayeuv2`

2. Title: "KBZ Cash In Fee Update Effective June 15!"
  - Timestamp shown: `25-06-13 10:40:07`
  - Policy statement captured: KBZ cash-in fee `0.3%` effective June 15.

3. Title: "Try Your Luck with Aung Bar Lay Online Lottery and Earn Cashback E-Money!"
  - Timestamp shown: `25-03-10 10:44:59`
  - Offer captured: `1.5%` cashback e-money on eligible lottery purchase amount.

4. Title: "Pay Your Electric Bill with MytelPay and Get Up to 10 GB Data Bonus!"
  - Timestamp shown: `24-06-10 14:38:32`
  - Offer captured: up to `10 GB` data bonus for electric bill payment.
  - Geographic coverage list appears (multiple states/regions/townships).
  - Embedded guide video detected: `https://www.youtube.com/watch?v=kEGY6SZXuxA`

### E3) Terms - Additional Precise Operational Clauses

Source route: `https://mytelpay.com.mm/#/terms-condition`

Additional high-value legal retrieval points (more granular than Part B):

1. Complaint submission window
  - A complaint/dispute should be submitted within `30 days` from transaction date.
  - Late submissions beyond that period may be rejected.

2. Complaint handling timeline
  - Initial handling target: within `5 business days`.
  - If unresolved, follow-up handling extension: up to `10 additional business days` with notice.

3. Refund processing references
  - Refund eligibility requires account ownership, evidence, and conditions under dispute/refund sections.
  - Merchant-linked refunds are coordinated with merchant policy and transaction verification.

4. Dispute forum and language
  - Arbitration reference: Myanmar Arbitration Law (2016) framework.
  - Seat/location noted: Yangon, Myanmar.
  - Hearing language noted: English.

5. Limitation period for claims
  - A one-year limitation reference appears for initiating certain action/dispute claims related to terms/services.

6. Termination and closure behavior
  - App uninstall alone does not close wallet account.
  - Closure requires formal request and balance handling per policy/regulator instruction.

### E4) Guideline Route Reality Check (Deep Pass)

Source routes:
- `https://mytelpay.com.mm/#/guideline`
- `https://mytelpay.com.mm/#/guideline/general-instructions`
- `https://mytelpay.com.mm/#/guideline/bill-payment`
- `https://mytelpay.com.mm/#/guideline/cash-in-out`
- `https://mytelpay.com.mm/#/guideline/transfer-money`

Deep-pass finding:
- Most guideline sub-routes still render `Coming Soon`.
- One surfaced item observed: `KBZ Mobile Banking` transfer/instruction card, but target detail route in this crawl still resolved as `Coming Soon`.

### E5) Additional RAG Indexing Hints from Deep Crawl

- Add `doc_subtype` metadata:
  - `faq_answer`
  - `promotion_notice`
  - `operational_clause`
- Add `time_signal` metadata for promotion/legal timing extraction:
  - `effective_date`
  - `posted_timestamp`
  - `deadline_days`
  - `handling_days`
- Add `channel` metadata:
  - `app`, `call_center`, `merchant`, `arbitration`
- Keep promotion chunks short (250-450 chars) due campaign-style language and numeric rewards.

## Suggested Metadata for Vector DB
- doc_type: legal_limits
- source: mytelpay_terms_condition
- language: mixed
- jurisdiction: MM
- fields: tier, daily_limit_mmk, monthly_limit_mmk, max_balance_mmk, kyc_level

---

## Part F - FAQ Full Catalog (By Category, Deep Pass)

- Source URL: https://mytelpay.com.mm/#/faq
- Crawl date: 2026-05-21
- Note: Some FAQ cards in SPA did not always render expandable answer text consistently in this session. Those entries are marked `answer_not_rendered_in_session`.

### F1) Category: General

Q1. How to update KYC?
- Answer: Click Verify Now and fill requested information in-app.

Q2. Can we register MytelPay account with other operators?
- Answer: Yes. Registration with other operators is supported.

Q3. How to solve your locked account?
- Answer: Contact Call Center 999 or 09688000999 and provide correct information for account recovery/reset support.

Q4. How to join MytelPay?
- Answer summary:
  - Download from App Store or Play Store, or direct link https://onelink.to/mytelpayeuv2.
  - Register flow: Create account -> fill profile -> verification code -> set PIN -> completed.

Q5. What is MytelPay?
- Answer summary: MytelPay is presented as a super app for daily payment utilities (cash-in, transfer, top-up, bill payment, cash-out via find-store).

### F2) Category: Cash In

Q1. Can switch between Mytel's phone balance and MytelPay e-money?
- Answer: answer_not_rendered_in_session

Q2. Is there any cash-in fees for cash-in to MytelPay account?
- Answer: answer_not_rendered_in_session

Q3. MytelPay e-money can transfer back to banks?
- Answer: answer_not_rendered_in_session

Q4. How to cash in your MytelPay account?
- Answer: answer_not_rendered_in_session

### F3) Category: Top Up

Q1. Can top up to all operators with MytelPay app?
- Answer: answer_not_rendered_in_session

Q2. What are the current top-up promotions?
- Answer: answer_not_rendered_in_session

Q3. Any top-up promotion for other operators?
- Answer: answer_not_rendered_in_session

### F4) Category: Transfer money

Q1. Is there any fees for transfer money?
- Answer: answer_not_rendered_in_session

Q2. Is there any current promotion for transfer money?
- Answer: answer_not_rendered_in_session

Q3. How to transfer money via MytelPay app?
- Answer summary:
  - Login MytelPay account.
  - Enter Transfer money feature.
  - Two transfer modes:
    - Wallet to wallet.
    - Wallet to non-wallet.
  - Common flow includes filling receiver/amount, confirming PIN, then OTP, then success.

Q4. Can we transfer to other MytelPay account?
- Answer: answer_not_rendered_in_session

### F5) Category: FTTH bill payment

Q1. Is there any current promotion for FTTH bill payment?
- Answer: answer_not_rendered_in_session

Q2. Can we make prepaid service for FTTH bill payment?
- Answer: answer_not_rendered_in_session

### F6) Category: Buying Game Cards

Q1. Is there any current promotion for buying game cards?
- Answer: answer_not_rendered_in_session

Q2. Can we buy game cards via MytelPay?
- Answer: Yes. Example game items mentioned include Diamonds, UC, Steam wallet, iTunes.

---

## Part G - Promotions Timeline (All Detected SPA Promotion Routes)

- Source route family: https://mytelpay.com.mm/#/post/promotions/*
- Crawl strategy: collect promotion links from home cards and follow detail routes.
- Result in this session: 4 unique promotion IDs detected and crawled.

### G1) Promotion ID 121eab5a-7e59-46cc-b7c0-ed4783fcb000
- Title: MytelPay Thingyan Splash Deals Are Here
- Posted timestamp: 26-04-07 09:50:34
- Core content:
  - QR scan campaign for MytelPay 2.0 (v5.0.3) with rewards.
  - Festival campaign messaging for Thingyan.
- External reference link: https://onelink.to/mytelpayeuv2

### G2) Promotion ID e4398a06-63c5-4036-974c-1cc94abacb8a
- Title: KBZ Cash In Fee Update Effective June 15
- Posted timestamp: 25-06-13 10:40:07
- Core content:
  - Cash-in fee policy update for KBZ.
  - Rate stated: 0.3%.
  - Effective timing stated: from June 15.

### G3) Promotion ID 89d0d0d1-8500-4f09-b50d-c9c715e30361
- Title: Try Your Luck with Aung Bar Lay Online Lottery and Earn Cashback E-Money
- Posted timestamp: 25-03-10 10:44:59
- Core content:
  - Cashback campaign on lottery purchase.
  - Rate stated: 1.5% e-money cashback.

### G4) Promotion ID 362f9d98-f3fe-4b28-9a80-32c6415f9e2b
- Title: Pay Your Electric Bill with MytelPay and Get Up to 10 GB Data Bonus
- Posted timestamp: 24-06-10 14:38:32
- Core content:
  - Electric bill payment bonus campaign.
  - Bonus stated: up to 10 GB data.
  - Includes region/township coverage list in post body.
  - Includes embedded guide video for electric bill flow.

---

## Part H - Chunk-ready Blocks (ID + Metadata + Retrieval Queries)

Use the blocks below directly for vector ingestion. Suggested block length target is 300-900 characters for FAQ and promotions, 700-1200 for legal clauses.

### H1) FAQ Chunks

chunk_id: FAQ_GENERAL_001
- doc_subtype: faq_answer
- source_url: https://mytelpay.com.mm/#/faq
- category: General
- language: en
- text: How to update KYC? Click Verify Now and fill requested information in-app.
- sample_queries:
  - how to update kyc in mytelpay
  - verify now kyc steps

chunk_id: FAQ_GENERAL_002
- doc_subtype: faq_answer
- source_url: https://mytelpay.com.mm/#/faq
- category: General
- language: en
- text: Locked account support is handled via Call Center 999 or 09688000999 after user verification.
- sample_queries:
  - mytelpay account locked how to unlock
  - mytelpay support phone for locked account

chunk_id: FAQ_GENERAL_003
- doc_subtype: faq_answer
- source_url: https://mytelpay.com.mm/#/faq
- category: General
- language: en
- text: Join flow is download app, create account, fill profile, enter verification code, set PIN, and complete registration.
- sample_queries:
  - how to register mytelpay account
  - mytelpay onboarding steps

chunk_id: FAQ_TRANSFER_001
- doc_subtype: faq_answer
- source_url: https://mytelpay.com.mm/#/faq
- category: Transfer money
- language: en
- text: Transfer flow supports wallet-to-wallet and wallet-to-non-wallet, with PIN and OTP confirmation.
- sample_queries:
  - transfer money wallet to non wallet mytelpay
  - mytelpay transfer otp pin flow

chunk_id: FAQ_GAMECARD_001
- doc_subtype: faq_answer
- source_url: https://mytelpay.com.mm/#/faq
- category: Buying Game Cards
- language: en
- text: Game card purchase via MytelPay is supported; examples mention Diamonds, UC, Steam wallet, and iTunes.
- sample_queries:
  - can buy game cards with mytelpay
  - mytelpay diamonds uc steam itunes

### H2) Promotion Chunks

chunk_id: PROMO_121EAB5A_001
- doc_subtype: promotion_notice
- source_url: https://mytelpay.com.mm/#/post/promotions/121eab5a-7e59-46cc-b7c0-ed4783fcb000
- posted_timestamp: 26-04-07 09:50:34
- language: en
- text: Thingyan Splash campaign post. Users scanning QR in MytelPay 2.0 (v5.0.3) are invited to join reward activity.
- sample_queries:
  - mytelpay thingyan splash deals
  - qr reward campaign mytelpay 2.0

chunk_id: PROMO_E4398A06_001
- doc_subtype: promotion_notice
- source_url: https://mytelpay.com.mm/#/post/promotions/e4398a06-63c5-4036-974c-1cc94abacb8a
- posted_timestamp: 25-06-13 10:40:07
- language: en
- text: KBZ cash-in fee update announces a 0.3 percent fee policy effective June 15.
- sample_queries:
  - kbz cash in fee mytelpay
  - mytelpay 0.3 percent cash in fee june 15

chunk_id: PROMO_89D0D0D1_001
- doc_subtype: promotion_notice
- source_url: https://mytelpay.com.mm/#/post/promotions/89d0d0d1-8500-4f09-b50d-c9c715e30361
- posted_timestamp: 25-03-10 10:44:59
- language: en
- text: Aung Bar Lay online lottery campaign states 1.5 percent cashback in e-money based on purchase amount.
- sample_queries:
  - mytelpay lottery cashback 1.5
  - aung bar lay mytelpay cashback

chunk_id: PROMO_362F9D98_001
- doc_subtype: promotion_notice
- source_url: https://mytelpay.com.mm/#/post/promotions/362f9d98-f3fe-4b28-9a80-32c6415f9e2b
- posted_timestamp: 24-06-10 14:38:32
- language: en
- text: Electric bill payment campaign offers up to 10 GB bonus and includes regional coverage and guide instructions.
- sample_queries:
  - mytelpay electric bill 10 gb bonus
  - where electric bill bonus available mytelpay

### H3) Legal Ops Chunks

chunk_id: TERMS_OPS_001
- doc_subtype: operational_clause
- source_url: https://mytelpay.com.mm/#/terms-condition
- section: complaints
- language: my
- text: Complaint or dispute should be submitted within 30 days from transaction date; late claims may be rejected.
- sample_queries:
  - complaint window mytelpay
  - how many days to raise dispute mytelpay

chunk_id: TERMS_OPS_002
- doc_subtype: operational_clause
- source_url: https://mytelpay.com.mm/#/terms-condition
- section: complaint_timeline
- language: my
- text: Initial complaint handling target is 5 business days; unresolved cases may be extended by an additional 10 business days with notice.
- sample_queries:
  - mytelpay complaint handling timeline
  - 5 business days 10 business days mytelpay

chunk_id: TERMS_OPS_003
- doc_subtype: operational_clause
- source_url: https://mytelpay.com.mm/#/terms-condition
- section: dispute_resolution
- language: my
- text: Terms reference arbitration in Yangon under Myanmar arbitration framework, with English hearing language noted.
- sample_queries:
  - mytelpay arbitration location
  - dispute resolution language mytelpay terms

chunk_id: TERMS_OPS_004
- doc_subtype: operational_clause
- source_url: https://mytelpay.com.mm/#/terms-condition
- section: closure
- language: my
- text: App uninstall does not mean account closure; formal closure request and balance handling process is required.
- sample_queries:
  - uninstall app close mytelpay account
  - formal account closure mytelpay
