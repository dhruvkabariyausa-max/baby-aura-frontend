# Profile Page API Specification

## Overview
This document defines all API endpoints required for the Profile page functionality, including request/response formats and database schema.

---

## 1. Get User Profile

**Endpoint:** `GET /api/profile`  
**Authentication:** Required (Bearer token)

### Description
Fetches complete user profile including subscription details, usage stats, and account info.

### Request Headers
```json
{
  "Authorization": "Bearer <jwt_token>",
  "Content-Type": "application/json"
}
```

### Response (Success - 200)
```json
{
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Sarah Johnson",
    "email": "sarah@example.com",
    "avatar_url": null,
    "created_at": "2025-01-15T10:30:00Z"
  },
  "subscription": {
    "id": "660e8400-e29b-41d4-a716-446655440001",
    "plan_type": "family",
    "plan_name": "Family",
    "price": 19,
    "total_portraits": 20,
    "used_portraits": 12,
    "remaining_portraits": 8,
    "purchased_at": "2025-01-15T10:35:00Z",
    "expires_at": null,
    "status": "active"
  },
  "usage_stats": {
    "total_generated": 12,
    "this_month": 5,
    "this_week": 2,
    "last_generated_at": "2025-01-13T14:20:00Z"
  }
}
```

### Response (Error - 401)
```json
{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Invalid or expired token"
  }
}
```

### Response (Error - 404)
```json
{
  "error": {
    "code": "NO_SUBSCRIPTION",
    "message": "User has no active subscription"
  }
}
```

---

## 2. Get Usage History

**Endpoint:** `GET /api/profile/activity`  
**Authentication:** Required (Bearer token)

### Description
Retrieves recent portrait generation activity for the user.

### Query Parameters
```
limit: number (default: 10, max: 50)
offset: number (default: 0)
```

### Request Example
```
GET /api/profile/activity?limit=10&offset=0
```

### Response (Success - 200)
```json
{
  "activities": [
    {
      "id": "770e8400-e29b-41d4-a716-446655440002",
      "portraits_count": 3,
      "template_name": "Christmas Theme",
      "created_at": "2025-01-13T14:20:00Z",
      "status": "completed"
    },
    {
      "id": "770e8400-e29b-41d4-a716-446655440003",
      "portraits_count": 2,
      "template_name": "Classic Portrait",
      "created_at": "2025-01-12T09:15:00Z",
      "status": "completed"
    },
    {
      "id": "770e8400-e29b-41d4-a716-446655440004",
      "portraits_count": 4,
      "template_name": "Vintage Style",
      "created_at": "2025-01-10T16:45:00Z",
      "status": "completed"
    }
  ],
  "total": 12,
  "hasMore": true
}
```

### Response (Error - 401)
```json
{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Authentication required"
  }
}
```

---

## 3. Update Profile

**Endpoint:** `PATCH /api/profile`  
**Authentication:** Required (Bearer token)

### Description
Updates user profile information (name, avatar).

### Request Body
```json
{
  "name": "Sarah Marie Johnson",
  "avatar_url": "https://example.com/avatar.jpg"
}
```

### Response (Success - 200)
```json
{
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Sarah Marie Johnson",
    "email": "sarah@example.com",
    "avatar_url": "https://example.com/avatar.jpg",
    "updated_at": "2025-01-13T15:30:00Z"
  }
}
```

### Response (Error - 400)
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": {
      "name": "Name must be between 2 and 100 characters"
    }
  }
}
```

---

## 4. Check Upgrade Eligibility

**Endpoint:** `GET /api/profile/upgrade-options`  
**Authentication:** Required (Bearer token)

### Description
Returns available upgrade options for the user's current plan.

### Response (Success - 200)
```json
{
  "current_plan": {
    "id": "family",
    "name": "Family",
    "price": 19,
    "total_portraits": 20
  },
  "can_upgrade": true,
  "available_upgrades": [
    {
      "plan_id": "professional",
      "plan_name": "Professional",
      "price": 39,
      "price_difference": 20,
      "total_portraits": 50,
      "additional_portraits": 30,
      "features": [
        "Ultra high-resolution",
        "Instant processing",
        "Commercial license",
        "Priority support"
      ]
    }
  ]
}
```

### Response (No Upgrades Available)
```json
{
  "current_plan": {
    "id": "professional",
    "name": "Professional",
    "price": 39,
    "total_portraits": 50
  },
  "can_upgrade": false,
  "available_upgrades": [],
  "message": "You're on the highest plan"
}
```

---

## 5. Get Plan Details

**Endpoint:** `GET /api/plans`  
**Authentication:** Optional

### Description
Returns all available subscription plans.

### Response (Success - 200)
```json
{
  "plans": [
    {
      "id": "starter",
      "name": "Starter",
      "price": 9,
      "total_portraits": 5,
      "features": [
        "5 AI baby portraits",
        "All background themes",
        "High-resolution downloads",
        "Private & secure",
        "Email support"
      ],
      "processing_speed": "standard",
      "support_level": "email",
      "popular": false
    },
    {
      "id": "family",
      "name": "Family",
      "price": 19,
      "total_portraits": 20,
      "features": [
        "20 AI baby portraits",
        "All background themes",
        "High-resolution downloads",
        "Priority processing",
        "Print-ready quality",
        "Email support"
      ],
      "processing_speed": "priority",
      "support_level": "email",
      "popular": true
    },
    {
      "id": "professional",
      "name": "Professional",
      "price": 39,
      "total_portraits": 50,
      "features": [
        "50 AI baby portraits",
        "All background themes",
        "Ultra high-resolution",
        "Instant processing",
        "Commercial license",
        "Priority support"
      ],
      "processing_speed": "instant",
      "support_level": "priority",
      "popular": false
    }
  ]
}
```

---

## 6. Track Portrait Generation

**Endpoint:** `POST /api/portraits/generate`  
**Authentication:** Required (Bearer token)

### Description
Creates a new portrait generation record and decrements user's remaining portraits.

### Request Body
```json
{
  "template_id": "christmas-2024",
  "image_url": "https://storage.example.com/uploads/user123/photo.jpg",
  "custom_prompt": "Add soft pink tones and vintage filter"
}
```

### Response (Success - 201)
```json
{
  "generation": {
    "id": "880e8400-e29b-41d4-a716-446655440005",
    "user_id": "550e8400-e29b-41d4-a716-446655440000",
    "template_id": "christmas-2024",
    "template_name": "Christmas Theme",
    "status": "processing",
    "created_at": "2025-01-13T16:00:00Z",
    "estimated_completion": "2025-01-13T16:00:03Z"
  },
  "remaining_portraits": 11,
  "subscription": {
    "used_portraits": 13,
    "total_portraits": 20
  }
}
```

### Response (Error - 402)
```json
{
  "error": {
    "code": "INSUFFICIENT_CREDITS",
    "message": "You have used all your portraits",
    "remaining_portraits": 0,
    "upgrade_url": "/pricing"
  }
}
```

### Response (Error - 429)
```json
{
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests. Please wait before generating more portraits.",
    "retry_after": 60
  }
}
```

---

## 7. Purchase/Upgrade Plan

**Endpoint:** `POST /api/subscriptions/purchase`  
**Authentication:** Required (Bearer token)

### Description
Initiates a plan purchase or upgrade. Returns Stripe checkout session URL.

### Request Body
```json
{
  "plan_id": "professional",
  "success_url": "https://babyaura.com/profile?upgrade=success",
  "cancel_url": "https://babyaura.com/pricing?upgrade=cancelled"
}
```

### Response (Success - 200)
```json
{
  "checkout_session": {
    "id": "cs_test_a1b2c3d4e5f6",
    "url": "https://checkout.stripe.com/pay/cs_test_a1b2c3d4e5f6",
    "expires_at": "2025-01-13T17:00:00Z"
  },
  "plan": {
    "id": "professional",
    "name": "Professional",
    "price": 39,
    "total_portraits": 50
  }
}
```

### Response (Error - 400)
```json
{
  "error": {
    "code": "INVALID_UPGRADE",
    "message": "Cannot downgrade from Professional to Family plan"
  }
}
```

---

## 8. Webhook: Payment Confirmation

**Endpoint:** `POST /api/webhooks/stripe`  
**Authentication:** Stripe webhook signature

### Description
Handles Stripe webhook events for successful payments and updates user subscription.

### Request Body (Stripe Event)
```json
{
  "type": "checkout.session.completed",
  "data": {
    "object": {
      "id": "cs_test_a1b2c3d4e5f6",
      "customer": "cus_123456",
      "client_reference_id": "550e8400-e29b-41d4-a716-446655440000",
      "metadata": {
        "plan_id": "professional",
        "user_id": "550e8400-e29b-41d4-a716-446655440000"
      },
      "amount_total": 3900,
      "payment_status": "paid"
    }
  }
}
```

### Response (Success - 200)
```json
{
  "received": true
}
```

### Internal Actions
1. Verify webhook signature
2. Extract user_id and plan_id from metadata
3. Update user_subscriptions table
4. Add portraits to user's balance
5. Send confirmation email

---

## Database Schema (Supabase)

### Table: `user_subscriptions`
```sql
CREATE TABLE user_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  plan_type text NOT NULL CHECK (plan_type IN ('starter', 'family', 'professional')),
  total_portraits integer NOT NULL,
  used_portraits integer DEFAULT 0 CHECK (used_portraits >= 0),
  purchased_at timestamptz DEFAULT now(),
  expires_at timestamptz,
  status text DEFAULT 'active' CHECK (status IN ('active', 'expired', 'cancelled')),
  stripe_session_id text,
  stripe_customer_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id)
);

-- Index for faster lookups
CREATE INDEX idx_user_subscriptions_user_id ON user_subscriptions(user_id);
CREATE INDEX idx_user_subscriptions_status ON user_subscriptions(status);

-- RLS Policies
ALTER TABLE user_subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own subscription"
  ON user_subscriptions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Service role can manage subscriptions"
  ON user_subscriptions FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
```

### Table: `portrait_generations`
```sql
CREATE TABLE portrait_generations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  template_id text NOT NULL,
  template_name text NOT NULL,
  original_image_url text NOT NULL,
  generated_image_url text,
  custom_prompt text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  error_message text,
  processing_time_ms integer,
  created_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

-- Indexes
CREATE INDEX idx_portrait_generations_user_id ON portrait_generations(user_id);
CREATE INDEX idx_portrait_generations_created_at ON portrait_generations(created_at DESC);
CREATE INDEX idx_portrait_generations_status ON portrait_generations(status);

-- RLS Policies
ALTER TABLE portrait_generations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own generations"
  ON portrait_generations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create generations"
  ON portrait_generations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);
```

### Table: `plans` (Static reference data)
```sql
CREATE TABLE plans (
  id text PRIMARY KEY,
  name text NOT NULL,
  price integer NOT NULL,
  total_portraits integer NOT NULL,
  features jsonb NOT NULL,
  processing_speed text NOT NULL,
  support_level text NOT NULL,
  popular boolean DEFAULT false,
  active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Insert initial data
INSERT INTO plans (id, name, price, total_portraits, features, processing_speed, support_level, popular, sort_order) VALUES
('starter', 'Starter', 9, 5, 
  '["5 AI baby portraits", "All background themes", "High-resolution downloads", "Private & secure", "Email support"]'::jsonb,
  'standard', 'email', false, 1),
('family', 'Family', 19, 20,
  '["20 AI baby portraits", "All background themes", "High-resolution downloads", "Priority processing", "Print-ready quality", "Email support"]'::jsonb,
  'priority', 'email', true, 2),
('professional', 'Professional', 39, 50,
  '["50 AI baby portraits", "All background themes", "Ultra high-resolution", "Instant processing", "Commercial license", "Priority support"]'::jsonb,
  'instant', 'priority', false, 3);

-- RLS Policy (public read)
ALTER TABLE plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Plans are viewable by everyone"
  ON plans FOR SELECT
  TO public
  USING (active = true);
```

---

## Implementation Notes

### Usage Tracking Function
```sql
-- Function to decrement portraits and track generation
CREATE OR REPLACE FUNCTION use_portrait_credit(
  p_user_id uuid,
  p_generation_id uuid
) RETURNS jsonb AS $$
DECLARE
  v_subscription user_subscriptions;
  v_result jsonb;
BEGIN
  -- Get current subscription
  SELECT * INTO v_subscription
  FROM user_subscriptions
  WHERE user_id = p_user_id
    AND status = 'active'
  FOR UPDATE;

  -- Check if subscription exists
  IF NOT FOUND THEN
    RAISE EXCEPTION 'No active subscription found';
  END IF;

  -- Check if portraits available
  IF v_subscription.used_portraits >= v_subscription.total_portraits THEN
    RAISE EXCEPTION 'Insufficient portrait credits';
  END IF;

  -- Increment used portraits
  UPDATE user_subscriptions
  SET used_portraits = used_portraits + 1,
      updated_at = now()
  WHERE id = v_subscription.id;

  -- Return updated stats
  SELECT jsonb_build_object(
    'used_portraits', v_subscription.used_portraits + 1,
    'total_portraits', v_subscription.total_portraits,
    'remaining_portraits', v_subscription.total_portraits - v_subscription.used_portraits - 1
  ) INTO v_result;

  RETURN v_result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

### Error Codes Reference

| Code | HTTP Status | Description |
|------|-------------|-------------|
| UNAUTHORIZED | 401 | Invalid or missing authentication |
| NO_SUBSCRIPTION | 404 | User has no active subscription |
| INSUFFICIENT_CREDITS | 402 | No remaining portraits |
| RATE_LIMIT_EXCEEDED | 429 | Too many requests |
| VALIDATION_ERROR | 400 | Invalid input data |
| INVALID_UPGRADE | 400 | Cannot perform requested upgrade |
| PAYMENT_FAILED | 402 | Payment processing failed |
| SERVER_ERROR | 500 | Internal server error |

---

## Frontend Integration Example

### Fetching Profile Data
```typescript
// src/services/profileApi.ts
import { supabase } from './supabase';

export async function getUserProfile() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  // Get subscription
  const { data: subscription, error: subError } = await supabase
    .from('user_subscriptions')
    .select('*')
    .eq('user_id', user.id)
    .eq('status', 'active')
    .single();

  if (subError) throw subError;

  // Get recent activity
  const { data: activities } = await supabase
    .from('portrait_generations')
    .select('id, template_name, created_at, status')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(10);

  return {
    user: {
      id: user.id,
      name: user.user_metadata?.name || user.email,
      email: user.email,
      created_at: user.created_at
    },
    subscription: {
      plan_type: subscription.plan_type,
      total_portraits: subscription.total_portraits,
      used_portraits: subscription.used_portraits,
      remaining_portraits: subscription.total_portraits - subscription.used_portraits,
      purchased_at: subscription.purchased_at
    },
    activities: activities || []
  };
}
```

### Using Portrait Credit
```typescript
export async function generatePortrait(templateId: string, imageUrl: string) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  // Check credits first
  const { data: subscription } = await supabase
    .from('user_subscriptions')
    .select('used_portraits, total_portraits')
    .eq('user_id', user.id)
    .single();

  if (subscription.used_portraits >= subscription.total_portraits) {
    throw new Error('INSUFFICIENT_CREDITS');
  }

  // Create generation record
  const { data: generation, error } = await supabase
    .from('portrait_generations')
    .insert({
      user_id: user.id,
      template_id: templateId,
      original_image_url: imageUrl,
      status: 'pending'
    })
    .select()
    .single();

  if (error) throw error;

  // Call edge function to process (this will decrement credits)
  const { data } = await supabase.functions.invoke('generate-portrait', {
    body: { generation_id: generation.id }
  });

  return data;
}
```

---

## Testing Checklist

- [ ] GET /api/profile returns correct user data
- [ ] GET /api/profile/activity pagination works
- [ ] PATCH /api/profile updates user info
- [ ] GET /api/profile/upgrade-options shows correct upgrades
- [ ] POST /api/portraits/generate decrements credits
- [ ] Error handling for insufficient credits
- [ ] POST /api/subscriptions/purchase creates checkout
- [ ] Webhook processes payments correctly
- [ ] RLS policies prevent unauthorized access
- [ ] Usage tracking function works atomically
