# ClinIQ by The Bossy Nurse

A nurse-first marketplace connecting vetted experienced nurses with healthtech/workflow SaaS companies for paid advisory calls.

## Overview

ClinIQ is a premium marketplace that bridges the gap between healthtech companies building workflow solutions and the nurses who actually use them. We connect vetted Tier 2-3 nurses (3+ years experience) with companies seeking authentic clinical insights.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with shadcn/ui patterns
- **State Management**: React Context + Server Actions
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The app will be available at `http://localhost:3000`

## Demo Mode

The application includes a **Demo Mode** toggle (visible in the header) that:

- Enables all features without real authentication
- Shows simulated nurse profiles and company data
- Allows testing the full booking flow
- Simulates Stripe payment processing
- Displays mock earnings and metrics

**To use Demo Mode:**
1. Click the "Demo Mode" toggle in the header
2. All gates (subscription, approval) are bypassed
3. Payment flows show success without real charges

## Application Flow

### For Nurses

1. **Sign Up** → Submit application with credentials
2. **Review Period** → 7-day vetting process (simulated)
3. **Dashboard** → Set rates, availability, view requests
4. **Engagements** → Accept/decline requests, complete calls
5. **Earnings** → Track payouts (mock data)

### For Companies

1. **Sign Up** → Register company details
2. **Subscribe** → $1,500/month subscription (simulated)
3. **Request Match** → Describe use case and requirements
4. **Book Call** → Select nurse, schedule, and pay
5. **Feedback** → Rate the engagement

## What's Mocked vs Real

### Mocked (Simulated)

- ✅ User authentication (demo mode bypasses)
- ✅ Stripe Connect payments (shows UI, no real charges)
- ✅ Database storage (in-memory mock data)
- ✅ Email notifications
- ✅ Calendar integrations
- ✅ NDA generation
- ✅ License verification

### Ready for Production Integration

- ⬜ Stripe Connect split payments
- ⬜ Database (Supabase/Planetscale recommended)
- ⬜ Auth (NextAuth.js or Clerk)
- ⬜ Email (Resend or SendGrid)
- ⬜ Calendar (Cal.com or Calendly API)
- ⬜ Document signing (DocuSign or HelloSign)

## Stripe Connect Integration (Future)

When ready to implement real payments:

### 1. Setup Stripe Connect

```typescript
// Create connected account for nurse
const account = await stripe.accounts.create({
  type: 'express',
  country: 'US',
  capabilities: {
    card_payments: { requested: true },
    transfers: { requested: true },
  },
});
```

### 2. Payment Flow

```typescript
// Create payment intent with application fee
const paymentIntent = await stripe.paymentIntents.create({
  amount: 30000, // $300 for 60-min call
  currency: 'usd',
  application_fee_amount: 4500, // 15% platform fee
  transfer_data: {
    destination: nurseStripeAccountId,
  },
});
```

### 3. Payout Schedule

- Nurses receive payouts 2-3 business days after call completion
- Platform fee (15%) retained by ClinIQ
- Companies pay total amount upfront

## Project Structure

```
cliniq/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Landing page
│   ├── nurse/
│   │   ├── signup/         # Nurse application
│   │   └── dashboard/      # Nurse dashboard
│   ├── company/
│   │   ├── signup/         # Company registration
│   │   ├── subscribe/      # Subscription paywall
│   │   ├── dashboard/      # Company dashboard
│   │   ├── match/          # Request expert match
│   │   └── book/           # Booking flow
│   └── metrics/            # Platform metrics (demo)
├── components/
│   ├── ui/                 # Base UI components
│   └── ...                 # Feature components
├── lib/
│   ├── mock-data.ts        # In-memory mock data
│   ├── types.ts            # TypeScript types
│   └── utils.ts            # Utilities
└── context/
    └── app-context.tsx     # Global state
```

## Engagement Types

### MVP (Now)
- **Advisory Calls**: 60-min ($300) or 90-min ($500) video calls

### Next Phase
- **Workflow Audits**: Deep-dive documentation reviews

### Scale Phase
- **Retainers**: Ongoing advisory relationships

## Rate Structure

| Duration | Nurse Rate | Platform Fee (15%) | Company Pays |
|----------|------------|-------------------|--------------|
| 60 min   | $255       | $45               | $300         |
| 90 min   | $425       | $75               | $500         |

## License

Proprietary - The Bossy Nurse LLC

## Support

For questions about this prototype, contact The Bossy Nurse team.
