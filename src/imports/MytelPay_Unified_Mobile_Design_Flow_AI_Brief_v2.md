---
title: "MytelPay Unified Mobile App Design Flow"
subtitle: "AI handoff guide for future MytelPay mobile products"
version: "v2 - MytelPay primary color and premium black-card update"
primaryBrandColor: "#D93079"
audience:
  - Figma Make
  - Google Stitch
  - Claude Design
  - Codex
  - AI design and code generation tools
source: "Converted from MytelPay_Unified_Mobile_Design_Flow_AI_Brief_v2.pdf"
---

# MytelPay Unified Mobile App Design Flow

**AI handoff guide for future MytelPay mobile products**  
**Primary brand color:** `#D93079`  
**Design direction:** modern fintech, simple for users, trustworthy, reusable, mobile-first.

This guide synthesizes the mobile design patterns of **MytelPay Edu360** and **MytelPay End-User Wallet v2** into one reusable flow for Figma Make, Google Stitch, Claude Design, Codex, and other AI design/code tools.

The v2 update sets the MytelPay representative primary color to `#D93079` and adds a premium black-card wallet palette for high-trust fintech surfaces such as virtual cards, high-limit wallets, VIP rewards, receipts, and advanced KYC states.

---

## Design North Star

Every future MytelPay mobile app should express these five principles.

| Principle | Definition for every MytelPay app |
|---|---|
| **Simple** | Reduce cognitive load with clean surfaces, direct wording, and clear hierarchy. |
| **Convenient** | Use one-hand thumb-zone navigation, `<= 2 taps` to primary tasks, and a persistent `QuickAccessMenu`. |
| **Trustworthy** | Show visible status, transparent fees, strong step-up authentication, clean receipts, and audit trails. |
| **Warm care** | Use helpful empty states, calm error handling, accessible support, and thoughtful success/reward moments. |
| **Pay it your way** | Let users choose payment method, authentication factor, language, theme, and preferred shortcuts. |

---

## 0. How to Use This Markdown

Use this Markdown as a single prompt source and QA checklist. It is not a replacement for official brand governance; it is a working pattern system for fast, consistent MytelPay mobile app generation.

| Audience | How to use |
|---|---|
| **Figma Make / Google Stitch** | Paste the master prompt plus the relevant screen template. Ask for mobile-first 9:16 screens using the token table and component rules. |
| **Claude Design / visual agents** | Use the unified flow, screen hierarchy, anti-pattern list, and visual tokens as the design contract. |
| **Codex / code generators** | Use the design-to-code rules, route map, component library, i18n contract, and security baseline as implementation constraints. |
| **Product teams** | Pick the product mode first, then apply the shared flow and quality gates before ideation. |

### Contents

1. Unified design thesis  
2. Product mode rules  
3. End-to-end user flow  
4. App shell and information architecture  
5. Visual identity and design tokens  
6. Reusable component system  
7. Interaction, motion, and no-scroll logic  
8. Authentication, KYC, SmartOTP, and trust UX  
9. i18n, content, and localization  
10. Data, API, and mock-readiness  
11. AI design/code handoff prompts  
12. Screen templates  
13. QA checklist and anti-patterns  
14. Source notes and synthesis decisions

---

## 1. Unified Design Thesis

All future MytelPay mobile products should feel like one ecosystem even when their primary domain differs.

Edu360 proves that a vertical product can embed payments without becoming a wallet-first dashboard. EU v2 proves that a pure wallet can make payment, KYC, QR, bill pay, transactions, vouchers, and support feel fast and safe.

The shared pattern is:

> **Domain-first hierarchy + MytelPay trust layer + one-hand action architecture + strict tokenized design.**

The common MytelPay mobile product should always answer four questions in the first fold:

1. **Who am I and what context am I in?**  
   Show profile, role, wallet/KYC trust state, and current organization/account when relevant.

2. **What matters now?**  
   Show the highest-value domain status first: balance for wallet apps; GPA, schedule, assignments for education; task KPIs for operations apps.

3. **What can I do in one hand?**  
   Put the most important CTAs in the lower half and expose them through Home shortcuts and `QuickAccessMenu`.

4. **Is it safe?**  
   Show status chips, masking, fee transparency, re-authentication, and calm error recovery before money or sensitive data moves.

### Operating Principle

Declare the product's primary domain first. The wallet is the hero only in wallet products. In vertical apps, payments are trusted embedded chrome that supports the domain task.

Unification does not mean identical screens. It means consistent physics, tokens, navigation, security, i18n, and success/recovery patterns across every product.

---

## 2. Product Mode Rules

Before generating any screen, AI tools must choose a product mode. This prevents generic dashboards, wallet overreach, and inconsistent hierarchy.

| Mode | Primary content | Wallet/payment role | Home hero | Typical examples |
|---|---|---|---|---|
| **Wallet-first** | Money movement, balance, bills, QR, transactions, vouchers | Core product | Balance card + 4 money shortcuts | MytelPay EU wallet, merchant mode, savings |
| **Vertical-domain** | Domain outcomes, tasks, schedules, status, operational KPIs | Embedded support layer | Domain summary + role-aware metrics | Edu360, healthcare, telco care, government services |
| **Hybrid marketplace** | Personalized services and miniapps | Service enablement | Context cards + pinned services | Future MytelPay super-app hub |

### Decision Rules

| Decision | Rule |
|---|---|
| If the app's value is money movement | Use the EU wallet hierarchy: balance, quick actions, promo/voucher, recent transactions, news/tips. |
| If the app's value is a domain outcome | Use the Edu360 hierarchy: role context, domain KPIs, schedule/tasks/alerts, embedded payment chip. |
| If there are multiple roles | Use role-aware layouts, not a single universal dashboard. Component reuse is allowed; hierarchy must change. |
| If a task is sensitive | Load the screen normally, but trigger `FastConfirm` only at the critical action. |
| If content is long | Use route segmentation, sheets, tabs, accordions, pagination, or view-more. Avoid nested scroll containers. |

### Non-negotiable

Do **not** use bottom tab bars as the main navigation. `QuickAccessMenu` owns global navigation and primary one-hand task access.

---

## 3. Unified End-to-End User Flow

```text
Open app
  -> Identify context
  -> Choose task
  -> Work surface
  -> FastConfirm
  -> Success receipt
  -> Repeat or support
```

| Stage | Design contract | Reusable components |
|---|---|---|
| **1. Launch and trust** | Show brand, language/theme state, device trust, session loading. Use skeletons before spinners when content is expected. | `RootLayout`, `AuthLayout`, `FullScreenLoader`, `LanguageSelector`, `ThemeProvider` |
| **2. Login or re-entry** | Trusted device users should reach Home through biometric/passkey first. New devices use phone + OTP + enrollment. CTA remains bottom-heavy. | `PhoneInput`, OTP sheet, `EnrollmentPrompt`, `FastConfirm` |
| **3. Context Home** | First fold shows the main outcome of the product. Wallet-first shows balance and money shortcuts; vertical apps show role/domain status first. | `TopBar`, `BalanceCard` or `DomainSummaryCard`, `MetricCard`, `QuickTile` |
| **4. Task launch** | Home shortcuts and FAB menu must get users to the action in `<= 2 taps`. Search in FAB prepares for future scale. | `QuickAccessMenu`, `MiniAppHub`, `PinnedApps`, `QuickJump` |
| **5. Work surface** | Use a focused screen with one primary action, clear status, compact cards, and only necessary secondary actions. | `MiniAppHeader`, `SectionCard`, `AmountPad`, `QRScanner`, `BillGrid` |
| **6. Step-up confirm** | Only critical action triggers re-auth. Use biometric -> TOTP -> passcode -> SMS fallback. Keep the tone calm. | `FastConfirmModal`, `ReAuthTicket`, `StatusChip` |
| **7. Success and retention** | Confirm result with receipt/e-invoice, action metadata, repeat/favorite shortcut, voucher or thank-you card when meaningful. | `ReceiptCard`, `TransactionDetail`, `ThankYouCard`, `RepeatAction`, `Favorite` |
| **8. Recovery** | Show safety-first errors: money is safe, next action is clear. Provide support through AI/Telegram/hotline. | `ErrorState`, `SupportSheet`, `NotificationDetail`, `ReportIssue` |

### State Model

Every flow should support:

- Loading
- Empty
- Normal
- Partial/offline
- Error
- Success
- Post-success

Sensitive operations keep a `pendingAction` state and execute only after `FastConfirm` returns a backend-authoritative ticket.

Success should never be a dead end. Offer a next best action: save receipt, repeat, favorite, view details, or contact support.

---

## 4. App Shell and Information Architecture

Use one shell across products so users can move between MytelPay apps without relearning navigation. Keep the mobile frame as the source of truth, with desktop as an additive exception.

| Layer | Rule |
|---|---|
| `RootLayout` | Mount `ThemeProvider`, `I18nProvider`, `AuthProvider`, `LoadingProvider`, `FastConfirmProvider`, then route `Outlet`. |
| `AuthLayout` | Public screens only: login, register, KYC, forgot phone/password, device recovery. |
| `MobileLayout` | Protected shell with `TopBar` where appropriate, page content, and global `QuickAccessMenu`. No private FABs. |
| Content area | Use min-height full screen and bottom clearance (`pb-24` / `pb-28`) so FAB never covers content. |
| Desktop | At `>=1024px`, add a side rail only as contextual support. Do not replace the FAB or change the mobile task logic. |

### Canonical Mobile Page Shape

```tsx
<div className="min-h-screen bg-background pb-24">
  <TopBar ... />
  <main className="px-4 mt-3">
    <PrimaryContextCard />
    <QuickActionGrid />
    <Sections />
  </main>
  <QuickAccessMenu />
</div>
```

### Global FAB Menu Contract

| Slot | Wallet-first default | Vertical-domain default |
|---|---|---|
| 1 | QR Pay | Home / Dashboard |
| 2 | Money In | Primary domain task |
| 3 | Money Out | MiniApp Hub |
| 4 | Transactions | Notifications |
| 5 | Vouchers | Profile |
| 6 | News | Settings |
| 7 | Profile | Support |
| 8 | Settings | Language |
| Always available | Support, language, theme, logout | Support, language, theme, logout |

### Desktop Rule

The side panel is additive context only: summaries, recent items, notifications, or quick jumps. Anything the user must interact with belongs in the main body.

---

## 5. Visual Identity and Design Tokens

The visual system should feel like a modern financial technology company: confident, clean, soft enough for daily use, and strong enough to protect money and identity.

All values must live in CSS variables so official brand values can be swapped without changing components.

### Recommended Unified Palette

| Token | Value | Use |
|---|---:|---|
| `--primary` | `#D93079` | Official MytelPay rose-magenta brand identity: primary CTA, focus ring, FAB, selected state. |
| `--primary-dark` | `#A51F5D` | Pressed/active primary, dark-mode depth, strong title accents. |
| `--primary-soft` | `#FCE7F1` | Subtle primary backgrounds, badges, low-emphasis highlights. |
| `--accent` | `#00C8B3` / `#059669` | Secondary highlight, money-in, positive status, safe progress. |
| `--secondary` | `#1E293B` | Financial contrast, text-heavy secondary CTA, deep panels. |
| `--destructive` | `#E11D48` | Errors, failed transactions, delete, money-out danger. |
| `--warning` | `#F59E0B` | Pending, due soon, attention without panic. |
| `--background` | `#FAFAFB` | Near-white app canvas, not pure white when possible. |
| `--foreground` | `#0F172A` | Primary text. |
| `--card` | `#FFFFFF` | Cards, sheets, modals. |
| `--border` | `#E2E8F0` | Soft separation. |

### CSS Token Example

```css
:root {
  --primary: #D93079;
  --primary-dark: #A51F5D;
  --primary-soft: #FCE7F1;
  --accent: #00C8B3;
  --money-in: #059669;
  --money-out: #E11D48;
  --secondary: #1E293B;
  --warning: #F59E0B;
  --background: #FAFAFB;
  --foreground: #0F172A;
  --card: #FFFFFF;
  --border: #E2E8F0;
  --ring: #D93079;
}
```

---

## 5.1 Premium Black-Card Wallet Color Range

Use this range when a surface needs to feel like a powerful premium bank card: virtual card, balance hero, KYC Level 2, high-limit wallet, VIP rewards, or receipt hero.

This is an accent system, not the default page background. Pair black depth with MytelPay `#D93079`, cool silver, restrained champagne, and teal trust signals.

| Token | Value | Use |
|---|---:|---|
| `--premium-black` | `#07070A` | Main black-card surface; virtual card and premium balance hero. |
| `--premium-black-2` | `#111118` | Layered card depth, inner panels, dark mode app chrome. |
| `--premium-graphite` | `#2A2D36` | Soft bands, chip modules, subtle contrast on black. |
| `--premium-platinum` | `#F4F7FA` | Primary text on black, large balance, cardholder name. |
| `--premium-silver` | `#C6CAD3` | Borders, metadata, masked card number, disabled on black. |
| `--premium-champagne` | `#C7A765` | Small premium glint only: tier badge, card edge, not general CTA. |
| `--premium-cyan` | `#22D3EE` | Security glow, NFC/QR active signal, scan focus line. |
| `--premium-magenta` | `#D93079` | MytelPay ownership mark, CTA accent, selected dot on black. |

### Premium Card CSS Example

```css
:root {
  --premium-black: #07070A;
  --premium-black-2: #111118;
  --premium-graphite: #2A2D36;
  --premium-platinum: #F4F7FA;
  --premium-silver: #C6CAD3;
  --premium-champagne: #C7A765;
  --premium-cyan: #22D3EE;
  --premium-magenta: #D93079;
}
```

### Premium Wallet Surface Prompt

```text
Design a MytelPay Premium Wallet card surface using #07070A as the main black-card base, #111118 as layered depth, #2A2D36 graphite modules, #F4F7FA for primary text, #C6CAD3 for metadata, #C7A765 as a restrained premium edge or tier glint, #22D3EE for NFC/QR security glow, and #D93079 as the MytelPay ownership mark and CTA accent. The surface should feel powerful like a premium bank card, but still clean, simple, and mobile-first.
```

### Usage Guardrail

Premium black-card styling is for high-trust wallet moments. Keep normal pages near-white or tokenized dark mode. Never turn Edu360 or other vertical-domain apps into black banking dashboards unless the product mode is wallet-first or the surface is explicitly a card/payment artifact.

---

## 5.2 Typography

| Token | Recommended size | Use |
|---|---:|---|
| `--text-display` | `40-50px` | Balance, hero numbers, major metric. |
| `--text-h1` | `28-32px` | Rare mobile page titles. |
| `--text-h2` | `22-24px` | Section title, screen title. |
| `--text-h3` | `18-20px` | Card title, sub-section. |
| `--text-base` | `15-16px` | Body, list row labels. |
| `--text-label` | `12-13px` | Badges, form labels. |
| `--text-caption` | `10-11px` | Metadata, timestamps. |

Use Inter for wallet-first apps. Lato/Inter from Edu360 is acceptable for vertical products. Myanmar text must get line-height `>= 1.6`. Amounts use tabular numbers and strong contrast.

### Shape, Elevation, and Dark Mode

- Radius: buttons `8-10px`, inputs `8-10px`, cards `12-16px`, large hero cards `20-24px`.
- Elevation: use 3 semantic shadows only: `sm` for cards, `md` for sheets/dropdowns, `lg` for modals/FAB/shell chrome.
- Dark mode: use the same semantic tokens. Do not create separate component logic for dark mode.
- Glass effect: use lightly blurred background and subtle border; avoid heavy solid blocks unless showing a brand hero or critical status.

---

## 6. Reusable Component System

Components should be reusable across wallet-first and vertical-domain products. Names below describe purpose, not final implementation paths.

| Component | Purpose | Key rules |
|---|---|---|
| `TopBar` | Greeting, logo, avatar, notifications, theme/language | Keep compact; do not hide primary page context behind it. |
| `PrimaryContextCard` | Balance card or domain summary | Hero of first fold. Wallet mode: balance; vertical mode: domain KPI. |
| `QuickTile` | Home shortcuts | 4-grid in first fold; 48-72px touch target; line icon; short label. |
| `QuickAccessMenu` | Global FAB navigation | Single source of global navigation. No custom FABs. |
| `MiniAppHeader` | Miniapp/service shell | Gradient hero, title, icon, optional meta/trailing action; compact on scroll if implemented. |
| `MetricCard` | KPI tile | Use tone semantics: primary, success, warning, danger, info, neutral. |
| `FastConfirmModal` | Step-up confirmation | Biometric-first, backend ticket, calm copy, no fake OTP. |
| `AmountPad` | Money amount input | Large amount, quick suggestions, MMK formatting, no native keyboard switching. |
| `StatusChip` | State visibility | Success, pending, failed, review, read-only, KYC level. |
| `TransactionRow` | Money activity list | Direction icon, merchant/counterparty, date/category, amount trailing. |
| `ReceiptCard` | Post-transaction proof | Reference, fee, timestamp, signed QR/e-invoice action. |
| `VoucherCard` | Promotions and rewards | Coupon shape, brand logo, clear discount, expiry. |
| `ThankYouCard` | Meaningful reward/success moment | Use sparingly after real value moments; confetti/motion, not UI emoji. |
| `EmptyState` | No data guidance | Human copy, one CTA, no blame. |
| `SkeletonList` | Loading | Prefer skeletons over spinners for data surfaces. |
| `SupportSheet` | Recovery | AI assistant, Telegram, hotline, FAQ, dispute/report issue. |

### Metric Tone Semantics

| Tone | Use for |
|---|---|
| `primary` | Scores, averages, balances, key user-owned value. |
| `success` | Completed, released, paid, present, on-track. |
| `warning` | Pending, due soon, awaiting approval, attention. |
| `danger` | Overdue, failed, absent, rejected, risk. |
| `info` | Raw counts, neutral factual totals. |
| `neutral` | Reference-only or static status. |

---

## 7. Interaction, Motion, and No-Scroll Logic

MytelPay apps should feel fast on low-end Android devices and precise on desktop. Hover is a desktop enhancement; active/press feedback is mandatory for mobile.

| Surface | Interaction |
|---|---|
| Cards | `cursor-pointer`, subtle shadow/border change on hover, active scale `0.98` on press. |
| Buttons | Active scale `0.95`, clear disabled/loading state, minimum `48x48px` target. |
| Rows | `transition-colors`, hover secondary tint, active secondary fill, chevron only when navigation occurs. |
| Tabs | Motion pill or segmented control; swipe is allowed where useful. |
| Sheets/drawers | Use for contextual tasks; prefer bottom sheet for mobile re-auth/trust flows. |
| Modals | Reserve for blocking decisions or irreversible moments; do not use modals as first thought. |

### Motion Rules

- Animate transform and opacity.
- Avoid animating layout properties such as width, height, margin, padding, or gap.
- Prefer `150-300ms` ease-out.
- No bounce or elastic effects for financial/security UI.
- Never rely on animation alone to convey status; use text and chips as well.
- Respect `prefers-reduced-motion` and stop carousel autoplay for reduced motion users.

### No-Scroll Synthesis

The common rule is: avoid nested scroll containers, horizontal native scrollbars, and scrollbars inside cards or modal bodies. Page-level scroll is acceptable when the full page is the scroll surface and the first fold still contains the critical context and CTA.

| Problem | Use instead |
|---|---|
| Long list in card | Show top 5-10 rows + View all route, pagination, or load more. |
| Wide table on mobile | Render as stacked cards; show more columns progressively at wider widths. |
| Complex form | Step wizard, bottom sheet segments, accordion, or route slices. |
| Carousel | Motion drag with hidden native scrollbar and visible next-card hint. |
| Dense analytics | Summary cards first, detail drill-down second. |

---

## 8. Authentication, KYC, SmartOTP, and Trust UX

Trust is a design surface, not only a security implementation. A MytelPay app must feel safe before a user moves money, edits identity, changes grades, or performs administrative actions.

```text
Phone -> OTP if needed -> Trust device -> Enroll factor -> Home
```

| Area | Unified rule |
|---|---|
| Phone identity | Default to Myanmar `+95` format and validate before OTP. |
| Trusted device | A new device must be explicitly trusted before sensitive sessions feel complete. |
| Factor priority | Biometric/passkey -> TOTP -> local passcode -> SMS OTP only when stronger factors are unavailable or device is untrusted. |
| Step-up trigger | Ask for `FastConfirm` at the critical action, not at miniapp entry. |
| Backend authority | Do not compare OTP or fabricate biometric success in the client. Send assertion/OTP to backend and receive a re-auth ticket. |
| KYC | Use a 5-step wizard: phone/OTP/passcode, NRC front, NRC back, selfie/liveness, review/submitted. Approved KYC fields are read-only. |
| Sensitive display | Mask NRC, phone, and balance by default where risk is high. Let the user reveal temporarily. |
| Support | Device mismatch or SmartOTP reset goes to hotline/Telegram/AI support, not a generic error page. |

### FastConfirm Copy Tone

| Situation | Recommended copy |
|---|---|
| Payment | Quick check - is this really you? |
| High amount | This is a larger payment. Confirm before we move it. |
| Error | We could not finish that. Your money is safe. Try again? |
| KYC submitted | Almost there. We protect this like it is ours. |

---

## 9. i18n, Content, and Localization

Every generated screen must be copy-ready for Myanmar, English, and Vietnamese. No user-facing text should be hardcoded in components. AI design tools should output keys and example copy, not only visible labels.

| Rule | Implementation |
|---|---|
| Key naming | Use `feature.screen.element`, camelCase, and descriptive keys. Example: `home.balance.maskToggle`. |
| Languages | Provide `my/en/vi` for every new key in the same change. |
| Dynamic data | Use interpolation for names, amount, dates, status, and counts. |
| Money | Display MMK as `K 125,000` or `125,000 MMK`. Amounts use tabular numbers and high contrast. |
| Myanmar script | Use Noto Sans Myanmar or fallback; line-height `>= 1.6`; test wrapping. |
| Names | Use `displayName` for staff/officials; use localized honorific utilities where required. |
| Tone | Confident, terse, caring. No marketing overuse, no UI emoji as icons, no blame in errors. |

### Content Hierarchy

- Primary CTA uses a verb and object: `Pay bill`, `Confirm payment`, `Trust device`, `Save receipt`.
- Secondary actions are explicit: `View details`, `Change method`, `Report issue`, `Contact support`.
- Status copy is factual: `Pending`, `Processing`, `Completed`, `Failed`, `Needs review`, `KYC read-only`.
- Empty states explain what will appear and provide one next action.

### i18n Key Example

```ts
home: {
  balance: {
    title: 'Available balance',
    maskToggle: 'Hide or show balance',
    lastUpdated: 'Updated {{time}}'
  }
}
```

---

## 10. Data, API, and Mock-Readiness

Future apps should be designed as if backend integration is real, even when prototypes use mocks. This keeps AI-generated UI from becoming disposable mock-only screens.

| Contract | Rule |
|---|---|
| Endpoint centralization | All API paths live in `constants/backendLinks.ts` or equivalent. No endpoint strings inside components. |
| Mock toggle | Use `callApi + mockResponse + mockDelayMs` and `VITE_USE_MOCK_API` to switch without refactor. |
| Auth headers | Include `Authorization`, `X-Device-ID`, `Accept-Language`, and re-auth ticket for critical requests. |
| Envelope | Handle raw JSON and envelope formats with `result/errorMessage`. |
| Localized backend fields | For dynamic entities, render `localizedTitle/status/label` from backend instead of local mapping. |
| Sensitive operations | Use re-auth challenge/verify endpoints; send `X-Re-Auth-Ticket` to the money/identity operation. |
| Offline/slow networks | Show cached data first where safe; skeletons for load; non-blocking inline loaders for small actions. |

### Recommended Context Boundaries

| Context | Owns |
|---|---|
| `AuthContext` | User, session, linked profiles, trusted device, SmartOTP state. |
| `WalletContext` | Balance, limits, linked banks/cards, refresh state. |
| `TransactionsContext` | List, filters, transaction detail, repeat data. |
| `VouchersContext` | Available vouchers, my vouchers, claim/apply actions. |
| `FastConfirmContext` | Pending action, factor selection, backend re-auth ticket. |
| `Theme/I18n` | Runtime theme and language selection. |

---

## 11. AI Design and Code Handoff Prompt

Use this master prompt when starting a new MytelPay mobile product. Add product-specific details after the Product Mode block.

```text
Build a modern mobile-first MytelPay app for Myanmar users. Use a 9:16 portrait-first frame and a one-hand, bottom-heavy layout. The app must use a single global QuickAccessMenu FAB for navigation, no bottom tab bar, no custom page FABs, and <= 2 taps from Home or FAB to each primary task.

Product mode: [wallet-first | vertical-domain | hybrid]. Primary domain: [money movement | education | other]. If wallet-first, make balance and money actions the Home hero. If vertical-domain, make domain outcomes the Home hero and show MytelPay only as embedded payment/trust chrome.

Use semantic design tokens only: --primary, --primary-dark, --primary-soft, --accent, --secondary, --success, --warning, --destructive, --background, --foreground, --card, --border, --muted, --ring, plus premium black-card tokens when needed. Set the official MytelPay primary to #D93079. Do not hardcode colors, spacing, typography, or radius in components. Use a MytelPay fintech look: clean near-white surfaces, confident rose-magenta primary, teal/emerald money-in, rose money-out, subtle borders, soft elevation, line icons. For premium wallet/card surfaces, use #07070A black, #111118 deep black, #2A2D36 graphite, #F4F7FA platinum, #C6CAD3 silver, #C7A765 champagne, #22D3EE security cyan, and #D93079 brand glints.

All text must be i18n-ready with my/en/vi keys. Do not hardcode visible copy. Show concise, caring, trustworthy microcopy. Use MMK display as K 125,000 or 125,000 MMK. Use Myanmar +95 phone defaults and KYC/NRC patterns where identity appears.

Use the flow: launch -> login/trust device -> context Home -> task launch -> work surface -> FastConfirm step-up for critical actions -> receipt/success -> repeat/favorite/support. FastConfirm priority is biometric/passkey -> TOTP -> passcode -> SMS OTP. Never turn biometric success into a fake OTP.

Create the screens with reusable components: TopBar, PrimaryContextCard, QuickTile, QuickAccessMenu, MiniAppHeader, MetricCard, StatusChip, AmountPad, FastConfirmModal, TransactionRow, ReceiptCard, VoucherCard, EmptyState, SkeletonList, SupportSheet. Avoid nested scrollbars; use view-more, pagination, tabs, sheets, accordions, or route segments for long content. Include dark/light theme readiness.
```

### Codex Implementation Guardrails

- Use React Router v7 Data Mode, not `react-router-dom`, if matching the reference stack.
- Keep shadcn/ui primitives protected; build app-specific composition components around them.
- Use TypeScript interfaces for user, KYC, transaction, voucher, notification, miniapp, and receipt objects.
- Add `useTranslation` to every component with user-facing text.
- Use `backendLinks` constants for every endpoint and a transport helper for every API call.
- Critical actions must call `FastConfirm` and require backend verification before mutation.

---

## 12. Reusable Screen Templates

These templates are suitable as individual AI prompts or acceptance criteria for generated screens.

| Screen | Required hierarchy | Primary components | Trust/security |
|---|---|---|---|
| **Login** | Logo, phone input, primary CTA in thumb zone, support/footer | `PhoneInput`, `LanguageSelector`, `FullScreenLoader` | No client-side OTP compare; trusted device path |
| **Register/KYC** | Step indicator, capture/review area, next CTA, help | `KYCUploader`, image lightbox, `ReviewCard` | Approved fields read-only; NRC/UID masked where needed |
| **Wallet Home** | Greeting, balance hero, 4 quick tiles, promos/vouchers, recent transactions | `BalanceCard`, `QuickTile`, `PromoCarousel`, `TransactionRow` | Balance mask, KYC status, safe refresh |
| **Vertical Home** | Role greeting, domain metrics, schedule/tasks, embedded payment chip | `DomainSummary`, `MetricCard`, `QuickTile` | RBAC, role-aware content |
| **MiniApp/Service** | `MiniAppHeader`, KPI grid, filters/tabs, section cards | `MiniAppHeader`, `MetricCard`, `SectionCard` | Step-up only on critical action |
| **QR Pay** | Camera/QR area, merchant resolve, amount, review, success | `QRScanner`, `AmountPad`, `ReviewSheet` | `FastConfirm` over threshold/always for pay |
| **Money In/Out** | Segmented methods, amount, fee, review, success | `AmountPad`, `BankList`, `AgentCode`, `ReceiptCard` | Fee transparency, re-auth ticket |
| **Transactions** | Filter bar, transaction rows, detail with timeline/receipt | `TransactionRow`, `Timeline`, `ReceiptCard` | Mask sensitive refs; report issue |
| **Vouchers** | Tabs, coupon cards, detail, apply CTA | `VoucherCard`, `AdSlot` | Terms visible before apply |
| **Settings** | Grouped rows: profile/security/preferences/accounts/privacy/support | `ListRow`, `ThemeToggle`, `LanguageSelector` | Step-up for security edits |

### Canonical MiniApp Body

```tsx
<div className="min-h-screen bg-background pb-24">
  <MiniAppHeader
    icon={Icon}
    title={t('feature.title')}
    subtitle={t('feature.subtitle')}
    gradient="from-primary via-chart-2 to-chart-1"
  />

  <div className="px-4 mt-3 relative z-10">
    <div className="grid grid-cols-2 gap-2 @md:grid-cols-3 @xl:grid-cols-4">
      <MetricCard tone="primary" ... />
      <MetricCard tone="success" ... />
      <MetricCard tone="warning" ... />
      <MetricCard tone="danger" ... />
    </div>

    <section className="mt-3 rounded-[var(--radius-card)] border border-border bg-card p-3 shadow-[var(--shadow-sm)]">
      ...
    </section>
  </div>
</div>
```

---

## 13. Quality Gates and Anti-Patterns

Every AI-generated design or implementation should pass these checks before handoff.

| Gate | Pass condition |
|---|---|
| Hierarchy | First fold answers context, current value/status, and next primary action. |
| One-hand use | Primary CTA and FAB targets are reachable in lower half; target size `>= 48x48px`. |
| 2-tap task access | Home/FAB reaches each core feature in `<= 2 taps`. |
| Single navigation system | `QuickAccessMenu` is the only global FAB; no bottom tab bar; no page-specific FAB. |
| Tokens | No hardcoded color, radius, shadow, or typography values in component classes. |
| i18n | All visible copy has `my/en/vi` keys; dynamic values use interpolation. |
| Security | Critical actions trigger backend-authoritative `FastConfirm`; no fake OTP or client-only trust. |
| Financial clarity | Amount, fee, counterparty, status, and receipt are explicit before/after payment. |
| No nested scroll | Lists/tables/forms use view-more, pagination, card layout, or route segmentation. |
| Accessibility | Contrast AA, amount contrast AAA, focus ring, screen-reader labels, reduced motion. |
| Performance | Skeletons for data loads, inline loaders for local actions, no layout-thrashing animations. |

### Anti-Patterns to Reject

- Generic SaaS hero: one big number, vague small label, and unrelated supporting stats.
- Wallet-first dashboard inside a vertical app, hiding the actual domain task.
- Desktop web table squeezed into mobile.
- Fintech navy/gold cliché unless official brand tokens require it.
- Emoji used as status icons. Use line icons and motion instead.
- Center modal for every interaction. Prefer sheets, inline expansion, routes, and drawers first.
- Hardcoded visible text, colors, endpoint URLs, or phone masks.
- Second FAB, bottom tabs, or custom local back buttons when the global back FAB already exists.

### Final Acceptance Phrase

> If a screen cannot explain the user's context, next action, risk, and result in the first interaction, simplify it before shipping.

---

## 14. Source Notes and Synthesis Decisions

This guide merges the current Edu360 and EU v2 markdown references into a common design system. Where the two sources differ, this guide uses mode-specific rules rather than forcing one product's hierarchy onto the other.

| Source area | Used for |
|---|---|
| Edu360 product context | Mobile-first 9:16, role-aware dashboards, domain-first hierarchy, MiniApp architecture, embedded wallet principle. |
| Edu360 design system | Magenta/teal identity, `MiniAppHeader`, `MetricCard`, `QuickAccessMenu`, typography, elevation, radius, motion rules. |
| Edu360 project guidelines | i18n, backend alignment, KYC/NRC, auth, SmartOTP, no private FAB, implementation and QA rules. |
| EU v2 design reference | Pay it your way, wallet-first Home, QR/money-in/money-out/bill-pay flows, KYC wizard, FastConfirm, security baseline, endpoint map. |
| EU v2 features docs | Thank-you card, smart notifications, inline loading, repeat transaction, guest mode, biometric enhancements, numeric keyboard patterns. |
| No-scroll / interaction / i18n guides | Nested-scroll avoidance, touch feedback, hover/active states, translation key conventions. |

### Key Synthesis Decisions

- Primary brand is expressed through semantic `--primary` rather than fixed component colors. The unified MytelPay value is `#D93079`; components must reference the token so future governance can still override safely.
- Premium black-card colors are additive: use them for wallet/card surfaces, VIP balance, high-limit trust states, and receipt heroes, not as a universal app background.
- No-scroll is interpreted as no nested/component scrollbars. Full-page scroll can exist when essential, but first fold must hold the critical context and CTA.
- The wallet is a mode, not a universal hero. It becomes the hero in MytelPay EU wallet; it stays embedded in Edu360-like vertical products.
- Security flows are standardized around `FastConfirm` and backend re-auth tickets. UI prototypes may mock responses, but they must not teach unsafe client-side logic.
- AI prompts should generate screens and reusable components together, not one-off static mockups.

---

## Appendix A. Copy-Paste Prompt Blocks

### Prompt for Figma Make / Google Stitch

```text
Create a mobile-first 9:16 MytelPay app screen system using the MytelPay unified design flow. Use #D93079 as the primary brand color through the --primary token. Use a clean fintech look with near-white surfaces, soft cards, subtle borders, rose-magenta CTAs, teal/emerald trust and money-in accents, and clear status chips. Use the single QuickAccessMenu FAB for navigation and do not use bottom tabs. Keep primary actions in the thumb zone. Generate reusable components, not one-off mockups.
```

### Prompt for Premium Wallet/Card Surface

```text
Create a premium black-card MytelPay wallet surface. Use #07070A as the main surface, #111118 as layered depth, #2A2D36 graphite modules, #F4F7FA for primary text, #C6CAD3 for metadata, #C7A765 as a restrained premium glint, #22D3EE as the security/NFC/QR glow, and #D93079 as MytelPay brand accent. The surface must feel powerful like a premium bank card but remain simple, legible, and trustworthy.
```

### Prompt for Codex

```text
Implement the generated MytelPay mobile screens with React, TypeScript, Tailwind CSS variables, React Router v7 Data Mode, react-i18next, and reusable components. Do not hardcode colors, copy, endpoint URLs, radius, typography, or private FABs. Use --primary: #D93079. Put endpoints in backendLinks.ts. Put user-facing copy in i18n keys for my/en/vi. Use FastConfirm for critical mutations and backend-authoritative re-auth. Use skeletons and inline loaders. Avoid nested scroll containers.
```

---

## Appendix B. Minimal Design Token Starter

```css
:root {
  --primary: #D93079;
  --primary-dark: #A51F5D;
  --primary-soft: #FCE7F1;
  --accent: #00C8B3;
  --success: #059669;
  --warning: #F59E0B;
  --destructive: #E11D48;
  --secondary: #1E293B;
  --background: #FAFAFB;
  --foreground: #0F172A;
  --card: #FFFFFF;
  --muted: #F1F5F9;
  --muted-foreground: #64748B;
  --border: #E2E8F0;
  --ring: #D93079;

  --money-in: #059669;
  --money-out: #E11D48;
  --money-neutral: #64748B;

  --premium-black: #07070A;
  --premium-black-2: #111118;
  --premium-graphite: #2A2D36;
  --premium-platinum: #F4F7FA;
  --premium-silver: #C6CAD3;
  --premium-champagne: #C7A765;
  --premium-cyan: #22D3EE;
  --premium-magenta: #D93079;

  --radius-button: 10px;
  --radius-input: 10px;
  --radius-card: 16px;
  --radius-xl: 24px;

  --text-display: 44px;
  --text-h1: 30px;
  --text-h2: 24px;
  --text-h3: 20px;
  --text-h4: 18px;
  --text-base: 16px;
  --text-label: 12px;
  --text-caption: 11px;

  --shadow-sm: 0px 4px 12px rgba(13, 10, 44, 0.06);
  --shadow-md: 0px 8px 24px rgba(13, 10, 44, 0.12);
  --shadow-lg: 0px 16px 48px rgba(13, 10, 44, 0.18);
}

[data-theme="dark"] {
  --background: #0B0F1A;
  --foreground: #F8FAFC;
  --card: #161E2E;
  --muted: #1F2937;
  --muted-foreground: #9CA3AF;
  --border: #374151;
  --primary: #D93079;
  --primary-soft: rgba(217, 48, 121, 0.16);
  --accent: #22D3EE;
}
```

---

**End of guide.**
