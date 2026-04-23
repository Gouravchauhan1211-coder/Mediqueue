# MediQueue - AI Comprehensive Documentation

🚀 Production-ready hospital queue optimization platform built with modern full-stack architecture.

This document provides complete technical documentation for understanding and modifying the MediQueue project. It is designed to help another AI understand the full system architecture, workflows, and implementation details.

---

## Problem

Hospitals often suffer from inefficient patient queues leading to:
- Long waiting times
- Poor patient experience
- Lack of queue transparency
- Difficulty prioritizing critical patients

## Solution

MediQueue solves these issues by introducing:
- Intelligent queue prioritization algorithm
- Predictive wait time estimation
- Real-time queue monitoring
- Hospital analytics dashboards
- Transparent queue tracking for patients

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USERS                                    │
│   (Patients / Doctors / Hospital Staff / Display Boards)        │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    React Frontend (TypeScript)                   │
│   ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐          │
│   │ Patient  │  │ Doctor  │  │ Mediator│  │ Public  │          │
│   │Dashboard│  │Dashboard│  │Dashboard│  │Display │          │
│   └──────────┘  └──────────┘  └──────────┘  └────────┘          │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Supabase Backend                             │
│   ┌────────────┐  ┌──────────┐  ┌────────────┐  ┌─────────┐     │
│   │ PostgreSQL│  │   Auth   │  │  Realtime  │  │   RLS   │     │
│   │Database  │  │   (JWT)  │  │Subscriptions│ │Policies│     │
│   └────────────┘  └──────────┘  └────────────┘  └─────────┘     │
└─────────────────────────────────────────────────────────────────┘
```

---

## Quick Examples

**Queue Progress (Terminal View)**
```
Token: T-011 | Dr. Sharma | Emergency    | ████████░░ 72%
Token: W-023 | Dr. Gupta  | Walk-in     | ██████░░░░ 54%
Token: W-027 | Dr. Singh  | Appointment | ████░░░░░░ 36%
```

**Estimated Wait Time API Response**
```json
{
  "queue_position": 3,
  "estimated_wait_minutes": 24,
  "confidence": 82,
  "patients_ahead": [
    {"token": "T-011", "estimated_time": 7},
    {"token": "W-023", "estimated_time": 10},
    {"token": "W-027", "estimated_time": 6}
  ]
}
```

---

## Table of Contents

1. [Problem](#problem)
2. [Solution](#solution)
3. [System Architecture](#system-architecture)
4. [Quick Examples](#quick-examples)
5. [Engineering Highlights](#engineering-highlights)
6. [Project Overview](#project-overview)
7. [Technology Stack](#technology-stack)
3. [Database Schema](#database-schema)
4. [Backend Functions (RPC)](#backend-functions-rpc)
5. [Frontend Architecture](#frontend-architecture)
6. [Services Layer](#services-layer)
7. [State Management](#state-management)
8. [Authentication Flow](#authentication-flow)
9. [Queue System](#queue-system)
10. [User Roles & Permissions](#user-roles--permissions)
11. [Key Algorithms](#key-algorithms)
12. [Real-time Features](#real-time-features)
13. [Development Setup](#development-setup)
14. [API Reference](#api-reference)

---

## Engineering Highlights

- Intelligent queue prioritization algorithm with weighted priority scoring
- Predictive wait time estimation using historical consultation data
- Real-time queue updates using Supabase Realtime subscriptions
- Role-based access control with PostgreSQL Row Level Security
- Optimized React state management using Zustand
- Custom hooks architecture for reusable logic
- Secure API validation using Zod
- Secure API logic using Postgres RPCs
- Queue transparency with live progress indicators

---

## Project Overview

**MediQueue** is a Smart Hospital Queue Management System that provides:
- Multi-role dashboards (Patient, Doctor, Hospital Staff/Mediator)
- Real-time queue management with intelligent priority scoring
- Appointment scheduling with AI-powered slot generation
- Walk-in patient registration
- Internal messaging
- Medical records management
- Doctor earnings tracking
- Public queue display board

### Project Type
- **Frontend**: React 19 SPA with TypeScript
- **Backend**: Supabase (PostgreSQL + Auth + Realtime)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS

---

## Technology Stack

### Frontend Dependencies
```json
{
  "react": "^19.2.4",
  "react-router-dom": "^7.14.0",
  "typescript": "^5.4.5",
  "zustand": "^5.0.12",
  "tailwindcss": "^3.4.19",
  "lucide-react": "^1.7.0",
  "recharts": "^3.8.1",
  "react-hook-form": "^7.72.1",
  "zod": "^4.3.6",
  "date-fns": "^4.1.0",
  "react-hot-toast": "^2.6.0",
  "@supabase/supabase-js": "^2.101.1"
}
```

### Development Dependencies
```json
{
  "vite": "^8.0.1",
  "eslint": "^9.0.0",
  "vitest": "^2.0.0"
}
```

---

## Database Schema

### Complete Table Definitions

#### 1. public.users
Core user profile table extending Supabase auth.users.

```sql
CREATE TABLE public.users (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email       TEXT NOT NULL,
  full_name   TEXT NOT NULL,
  phone       TEXT,
  role        TEXT NOT NULL DEFAULT 'patient' 
              CHECK (role IN ('patient', 'doctor', 'mediator')),
  avatar_url  TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
```

**Indexes:**
- Primary key on `id`

**RLS Policies:**
- SELECT: Users can read their own profile; doctors and mediators can read all; patients can read doctors.

#### 2. public.patients
Extended patient information.

```sql
CREATE TABLE public.patients (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id           UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  date_of_birth     DATE,
  blood_type        TEXT CHECK (blood_type IN ('A+','A-','B+','B-','AB+','AB-','O+','O-','')),
  allergies         TEXT[] DEFAULT '{}',
  medical_history   TEXT[] DEFAULT '{}',
  emergency_contact JSONB DEFAULT '{}',
  insurance_info    JSONB DEFAULT '{}',
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);
```

#### 3. public.doctors
Doctor profiles with specialization, fees, and availability.

```sql
CREATE TABLE public.doctors (
  id                      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id                 UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  specialization          TEXT NOT NULL,
  license_number          TEXT UNIQUE,
  department              TEXT,
  consultation_avg_time   INTEGER DEFAULT 15,
  experience_years        INTEGER DEFAULT 0,
  rating                  DECIMAL(2,1) DEFAULT 5.0,
  bio                     TEXT,
  availability_schedule   JSONB DEFAULT '{}',
  is_available            BOOLEAN DEFAULT TRUE,
  education               TEXT,
  education_institution   TEXT,
  hospital_name           TEXT,
  location                TEXT,
  name                    TEXT,
  first_visit_fee         DECIMAL(10,2) DEFAULT 0,
  follow_up_fee           DECIMAL(10,2) DEFAULT 0,
  emergency_fee           DECIMAL(10,2) DEFAULT 0,
  fixed_fee               DECIMAL(10,2) DEFAULT 0,
  fee_type                TEXT DEFAULT 'by_visit_type' 
                          CHECK (fee_type IN ('by_visit_type','fixed','any')),
  daily_capacity          INTEGER DEFAULT 30,
  created_at              TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);
```

**Fee Structure:**
- `fee_type`: 'by_visit_type' (different fees per visit type), 'fixed' (one flat fee), 'any' (any visit type)

#### 4. public.appointments
Scheduled appointments with payment tracking.

```sql
CREATE TABLE public.appointments (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id      UUID NOT NULL REFERENCES public.users(id),
  doctor_id       UUID NOT NULL REFERENCES public.doctors(id),
  scheduled_time  TIMESTAMPTZ NOT NULL,
  visit_type      TEXT NOT NULL DEFAULT 'first_visit'
                  CHECK (visit_type IN ('first_visit','follow_up','emergency')),
  symptoms        TEXT,
  status          TEXT NOT NULL DEFAULT 'pending'
                  CHECK (status IN ('pending','confirmed','completed','cancelled','no_show')),
  notes           TEXT,
  family_member_id UUID REFERENCES public.family_members(id) ON DELETE SET NULL,
  payment_method TEXT CHECK (payment_method IN ('cash','card','upi')),
  payment_status TEXT DEFAULT 'pending' 
                CHECK (payment_status IN ('pending','paid','partial','waived')),
  consultation_fee DECIMAL(10,2) DEFAULT 0,
  additional_charges DECIMAL(10,2) DEFAULT 0,
  additional_charges_details JSONB DEFAULT '[]',
  total_amount    DECIMAL(10,2) DEFAULT 0,
  paid_amount   DECIMAL(10,2) DEFAULT 0,
  payment_time  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);
```

#### 5. public.queue_entries
Real-time queue management with priority scoring.

```sql
CREATE TABLE public.queue_entries (
  id                          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  doctor_id                   UUID NOT NULL REFERENCES public.doctors(id),
  patient_id                  UUID NOT NULL REFERENCES public.users(id),
  appointment_id              UUID REFERENCES public.appointments(id),
  queue_type                  TEXT NOT NULL DEFAULT 'walk_in'
                              CHECK (queue_type IN ('appointment','walk_in','emergency')),
  token_number                TEXT NOT NULL,
  priority_score             INTEGER DEFAULT 100,
  predicted_consultation_time INTEGER DEFAULT 15,
  status                     TEXT NOT NULL DEFAULT 'waiting'
                              CHECK (status IN ('waiting','in_consultation','completed','skipped','no_show','cancelled')),
  check_in_status            BOOLEAN DEFAULT FALSE,
  check_in_time              TIMESTAMPTZ,
  called_at                  TIMESTAMPTZ,
  completed_at                TIMESTAMPTZ,
  family_member_id            UUID REFERENCES public.family_members(id) ON DELETE SET NULL,
  arrival_status             TEXT DEFAULT 'pending' 
                              CHECK (arrival_status IN ('pending', 'arrived', 'late', 'no_show')),
  queue_position             INTEGER,
  created_at                 TIMESTAMPTZ DEFAULT NOW()
);
```

**Indexes:**
- `idx_queue_doctor` on `doctor_id`
- `idx_queue_priority` on `priority_score DESC`

#### 6. public.medical_records
Doctor consultation notes and prescriptions.

```sql
CREATE TABLE public.medical_records (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id      UUID NOT NULL REFERENCES public.users(id),
  doctor_id       UUID NOT NULL REFERENCES public.doctors(id),
  appointment_id  UUID REFERENCES public.appointments(id),
  diagnosis       TEXT NOT NULL,
  prescription    JSONB DEFAULT '[]',
  notes           TEXT,
  attachments    TEXT[] DEFAULT '{}',
  created_at     TIMESTAMPTZ DEFAULT NOW()
);
```

#### 7. public.family_members
Family member management for patient proxy appointments.

```sql
CREATE TABLE public.family_members (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id      UUID NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE,
  name            TEXT NOT NULL,
  relationship   TEXT NOT NULL,
  date_of_birth  DATE,
  blood_type     TEXT,
  notes          TEXT,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);
```

#### 8. public.messages
Internal messaging between users.

```sql
CREATE TABLE public.messages (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sender_id   UUID NOT NULL REFERENCES public.users(id),
  receiver_id UUID NOT NULL REFERENCES public.users(id),
  content    TEXT NOT NULL,
  read       BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

**RLS Policy:** Only sender and receiver can read their messages.

#### 9. public.notifications
User notifications.

```sql
CREATE TABLE public.notifications (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID NOT NULL REFERENCES public.users(id),
  user_role  TEXT CHECK (user_role IN ('patient', 'doctor', 'mediator')),
  title      TEXT NOT NULL,
  message   TEXT NOT NULL,
  type      TEXT DEFAULT 'system'
             CHECK (type IN ('appointment','queue','medical','message','system')),
  is_read   BOOLEAN DEFAULT FALSE,
  metadata  JSONB DEFAULT '{}',
  updated_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

**RLS Policy:** Only the user can read their notifications.

#### 10. public.consultation_history
Track historical consultation durations.

```sql
CREATE TABLE public.consultation_history (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  doctor_id       UUID NOT NULL REFERENCES public.doctors(id),
  patient_id      UUID NOT NULL REFERENCES public.users(id),
  queue_entry_id  UUID REFERENCES public.queue_entries(id),
  duration_minutes INTEGER NOT NULL,
  started_at     TIMESTAMPTZ NOT NULL,
  ended_at       TIMESTAMPTZ NOT NULL,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);
```

#### 11. public.audit_logs
System audit trail.

```sql
CREATE TABLE public.audit_logs (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id    UUID REFERENCES auth.users(id),
  action     TEXT NOT NULL,
  target_table TEXT,
  target_id  UUID,
  payload    JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Backend Functions (RPC)

### 1. call_next_patient(p_doctor_id UUID)

Atomically completes the current patient in consultation and calls the next highest-priority waiting patient.

```sql
CREATE OR REPLACE FUNCTION public.call_next_patient(p_doctor_id UUID)
RETURNS JSON AS $$
DECLARE
  v_next_entry RECORD;
BEGIN
  -- Complete current consultation
  UPDATE public.queue_entries SET status = 'completed', completed_at = NOW()
  WHERE doctor_id = p_doctor_id AND status = 'in_consultation';

  -- Get next highest priority waiting patient who has checked in
  SELECT q.*, u.full_name as patient_name FROM public.queue_entries q
  JOIN public.users u ON u.id = q.patient_id
  WHERE q.doctor_id = p_doctor_id AND q.status = 'waiting' AND q.check_in_status = true
  ORDER BY q.priority_score DESC, q.created_at ASC LIMIT 1 INTO v_next_entry;

  IF v_next_entry.id IS NULL THEN RETURN NULL; END IF;

  -- Call next patient
  UPDATE public.queue_entries SET status = 'in_consultation', called_at = NOW() 
  WHERE id = v_next_entry.id;

  RETURN json_build_object(
    'id', v_next_entry.id, 
    'patient_id', v_next_entry.patient_id, 
    'patient_name', v_next_entry.patient_name, 
    'token_number', v_next_entry.token_number
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

**Usage:** Called by doctor to advance queue.

### 2. calculate_entry_priority(p_entry queue_entries)

Calculates priority score based on queue type and waiting time.

```sql
CREATE OR REPLACE FUNCTION public.calculate_entry_priority(p_entry public.queue_entries)
RETURNS INTEGER AS $$
DECLARE
  score INTEGER := 0;
  v_now TIMESTAMPTZ := NOW();
  v_waiting_mins INTEGER;
BEGIN
  -- Base score by queue type
  IF p_entry.queue_type = 'emergency' THEN score := 500;
  ELSIF p_entry.queue_type = 'appointment' THEN score := 100;
  ELSE score := 60; END IF;

  -- Waiting time bonus
  v_waiting_mins := EXTRACT(EPOCH FROM (v_now - p_entry.created_at)) / 60;
  score := score + v_waiting_mins;

  -- Check-in bonus
  IF p_entry.check_in_status THEN score := score + 80; END IF;
  
  RETURN score;
END;
$$ LANGUAGE plpgsql STABLE;
```

### 3. get_hospital_realtime_metrics()

Returns hospital-wide real-time metrics.

```sql
CREATE OR REPLACE FUNCTION public.get_hospital_realtime_metrics()
RETURNS JSON AS $$
DECLARE
  v_total_today INTEGER;
  v_waiting INTEGER;
  v_completed INTEGER;
BEGIN
  SELECT COUNT(*) INTO v_total_today FROM public.queue_entries WHERE created_at >= CURRENT_DATE;
  SELECT COUNT(*) INTO v_waiting FROM public.queue_entries WHERE status = 'waiting' AND created_at >= CURRENT_DATE;
  SELECT COUNT(*) INTO v_completed FROM public.queue_entries WHERE status = 'completed' AND created_at >= CURRENT_DATE;
  
  RETURN json_build_object(
    'total_patients_today', v_total_today, 
    'active_queues', v_waiting, 
    'completed_consultations', v_completed
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

### 4. get_user_role()

Returns the current user's role from JWT.

```sql
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS TEXT AS $$
  SELECT COALESCE(auth.jwt()->'user_metadata'->>'role', 'patient');
$$ LANGUAGE SQL STABLE;
```

---

## Frontend Architecture

### Directory Structure

```
mediqueue/
├── src/                  # React Application Source
├── supabase/
│   └── master_schema.sql  # Unified Production Schema
├── public/               # Static Assets
├── .env                  # Environment Variables
├── package.json          # Project Dependencies
└── vite.config.js        # Build Configuration
```

### Route Structure

All routes are defined in `App.jsx` using React Router.

**Auth Routes:**
- `/login`
- `/register`
- `/forgot-password`

**Patient Routes (role: patient):**
- `/patient` - Dashboard
- `/patient/appointments` - My appointments
- `/patient/book` - Book new appointment
- `/patient/queue` - Queue status
- `/patient/records` - Medical records
- `/patient/messages` - Messages
- `/patient/profile` - Profile
- `/patient/family` - Family members
- `/patient/doctors` - Browse doctors

**Doctor Routes (role: doctor):**
- `/doctor` - Dashboard
- `/doctor/queue` - Current queue
- `/doctor/consultation` - Consultation screen
- `/doctor/appointments` - Scheduled appointments
- `/doctor/history` - Patient history
- `/doctor/messages` - Messages
- `/doctor/profile` - Profile
- `/doctor/earnings` - Earnings

**Mediator Routes (role: mediator):**
- `/mediator` - Dashboard
- `/mediator/queue` - Queue control
- `/mediator/walkin` - Walk-in registration
- `/mediator/doctors` - Doctor management
- `/mediator/operations` - Hospital operations
- `/mediator/reports` - Analytics
- `/mediator/profile` - Profile

**Public Routes:**
- `/display` - Queue display board (no auth required)

---

## Services Layer

### queue.service.js

Main service for queue operations.

```javascript
export const queueService = {
  // Get queue entries (optionally filtered by doctor)
  async getQueue(doctorId),
  
  // Add new entry to queue
  async addToQueue(entryData),
  
  // Update queue entry
  async updateEntry(id, updates),
  
  // Call next patient (uses RPC)
  async callNextPatient(doctorId),
  
  // Get patient's current token
  async getPatientToken(patientId),
  
  // Get hospital-wide metrics
  async getHospitalMetrics(),
  
  // Subscribe to real-time queue changes
  subscribeToQueue(doctorId, callback),
}
```

### appointments.service.js

```javascript
export const appointmentsService = {
  async getAppointments(filters),
  async getAppointmentById(id),
  async createAppointment(data),
  async updateAppointment(id, updates),
  async cancelAppointment(id),
  async checkIn(appointmentId),
  async getAvailableSlots(doctorId, date),
}
```

### doctors.service.js

```javascript
export const doctorsService = {
  async getDoctors(filters),
  async getDoctorById(id),
  async getDoctorProfile(userId),
  async updateDoctorProfile(id, updates),
  async updateAvailability(id, schedule),
  async searchDoctors(query, specialization),
}
```

### patients.service.js

```javascript
export const patientsService = {
  async getPatientProfile(userId),
  async updatePatientProfile(id, updates),
  async getFamilyMembers(patientId),
  async addFamilyMember(data),
  async getMedicalHistory(patientId),
}
```

---

## State Management

### authStore.js (Zustand)

Manages authentication state with persistence.

```javascript
export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,           // Supabase auth user
      profile: null,        // users table record
      isLoading: false,
      isInitialized: false,
      error: null,
      
      // Initialize from persisted session
      initialize: async () => {...},
      
      // Login with email/password
      login: async (email, password) => {...},
      
      // Register new user
      register: async ({ full_name, email, phone, password, role }) => {...},
      
      // Logout
      logout: async () => {...},
      
      // Update profile
      updateProfile: async (updates) => {...},
    }),
    {
      name: 'mq-auth',  // localStorage key
      partialize: (state) => ({ user: state.user, profile: state.profile }),
    }
  )
)
```

### queueStore.js

```javascript
export const useQueueStore = create((set, get) => ({
  entries: [],
  currentQueue: null,
  isLoading: false,
  
  fetchQueue: async (doctorId) => {...},
  addToQueue: async (entry) => {...},
  callNext: async (doctorId) => {...},
  updateEntry: async (id, updates) => {...},
}))
```

---

## Authentication Flow

### Login Flow
1. User enters email/password
2. `authStore.login()` calls `supabase.auth.signInWithPassword()`
3. On success, fetches user profile from `public.users` table
4. Fetches role-specific ID (doctor_id or patient_id)
5. Redirects to role-based dashboard

### Registration Flow
1. User fills registration form (name, email, phone, password, role)
2. `authStore.register()` calls `supabase.auth.signUp()`
3. Supabase trigger `handle_new_user()` automatically:
   - Creates record in `public.users` with role
   - Creates record in `public.patients` or `public.doctors` based on role
4. User is redirected to login

### Protected Routes
The `ProtectedRoute` component wraps all role-specific routes:

```javascript
<ProtectedRoute allowedRoles={['patient']}>
  <PatientDashboard />
</ProtectedRoute>
```

It checks:
1. User is authenticated
2. User's role is in allowedRoles
3. Redirects to appropriate dashboard if unauthorized

---

## Queue System

### Priority Algorithm

The queue uses a weighted priority system defined in `queueEngine.js`:

```javascript
const WEIGHTS = {
  APPOINTMENT_BASE: 100,      // Appointments get base priority
  WALK_IN_BASE: 60,           // Walk-ins are lower priority
  EMERGENCY_BONUS: 500,     // Emergencies jump to front
  CHECK_IN_BONUS: 80,        // Checked-in patients get priority
  WAITING_TIME_PER_MIN: 1,    // Priority increases with wait time
  LATENESS_PENALTY_PER_5MIN: 30,
  EARLY_ARRIVAL_BONUS: 20,
}
```

### Priority Score Calculation

1. **Base Priority** (by queue type):
   - Emergency: 500
   - Appointment: 100
   - Walk-in: 60

2. **Waiting Time Bonus**:
   - +1 point per minute waited

3. **Check-in Bonus**:
   - +80 points when checked in

4. **Early Arrival Bonus** (for appointments):
   - +20 base + 2 per 5 minutes early

5. **Lateness Penalty** (for appointments):
   - -30 per 5 minutes late (floor at walk-in + 10)

### Token Number Format
- `E-001` to `E-999` for emergencies
- `W-001` to `W-999` for walk-ins
- `T-001` to `T-999` for appointments

### Queue Flow

1. **Patient joins queue** (via appointment or walk-in)
2. **Gets token number** (unique within queue type)
3. **Priority score calculated** (stored in database)
4. **Patient checks in** (at hospital reception)
5. **Check-in bonus applied** (+80 points)
6. **Doctor calls next patient** (highest priority)
7. **Status changes**: waiting → in_consultation → completed

---

## User Roles & Permissions

### Patient (role: 'patient')
- Register/login
- Book appointments
- View own queue status
- Add family members
- Send messages to doctors
- View medical records

### Doctor (role: 'doctor')
- Login
- View and manage queue
- Call patients
- Conduct consultations
- Create medical records
- View earnings

### Mediator (role: 'mediator')
- Login
- Register walk-in patients
- Control all queues
- Manage doctors (add/update)
- View analytics/reports
- Hospital operations

---

## Key Algorithms

### Calculate Priority Score (queueEngine.js)

```javascript
export function calculatePriorityScore(entry) {
  const now = new Date()
  let score = 0

  // 1. Base priority by queue type
  switch (entry.queue_type) {
    case 'emergency': score += 500; break;
    case 'appointment': score += 100; break;
    case 'walk_in': score += 60; break;
  }

  // 2. Waiting time bonus
  const waitingMinutes = differenceInMinutes(now, new Date(entry.created_at))
  score += waitingMinutes * 1

  // 3. Check-in bonus
  if (entry.check_in_status) score += 80

  // 4. Early arrival bonus
  if (entry.appointment_id && entry.check_in_time && entry.scheduled_time) {
    const minutesEarly = differenceInMinutes(
      new Date(entry.scheduled_time), 
      new Date(entry.check_in_time)
    )
    if (minutesEarly >= 5) {
      score += 20 + Math.floor(minutesEarly / 5) * 2
    }
  }

  // 5. Lateness penalty
  if (entry.scheduled_time && entry.queue_type === 'appointment') {
    const lateMinutes = differenceInMinutes(now, new Date(entry.scheduled_time))
    if (lateMinutes > 0) {
      score -= Math.floor(lateMinutes / 5) * 30
      score = Math.max(score, 70) // Floor: above walk-in base
    }
  }

  return Math.round(score)
}
```

### Predict Consultation Time (timeEstimator.js)

```javascript
export async function predictConsultationTime({
  doctorId,
  doctorAvgTime = 15,
  visitType = 'follow_up',
  symptomsCount = 1,
  isNewPatient = false,
  patientsSeenToday = 0,
}) {
  // Get historical average if doctorId provided
  let baseTime = doctorId 
    ? await getDoctorAvgConsultationTime(doctorId) 
    : doctorAvgTime

  let time = baseTime

  // Visit type multiplier
  time *= {
    first_visit: 1.5,
    follow_up: 1.0,
    emergency: 0.8,
    walk_in: 1.1,
  }[visitType] || 1.0

  // Symptom complexity
  time += {
    low: 0,      // 1-2 symptoms
    medium: 3,   // 3-5 symptoms
    high: 7,     // 6+ symptoms
  }[symptomsCount <= 2 ? 'low' : symptomsCount <= 5 ? 'medium' : 'high']

  // New patient penalty
  if (isNewPatient) time += 5

  // Doctor fatigue factor
  const fatigueFactor = 1 + (Math.floor(patientsSeenToday / 20) * 0.1)
  time *= fatigueFactor

  return Math.max(5, Math.round(time))
}
```

---

## Real-time Features

### Supabase Realtime

The app subscribes to real-time changes on:

1. **queue_entries** - For live queue updates
2. **appointments** - For booking changes
3. **notifications** - For push notifications
4. **messages** - For new messages

### Subscription Pattern

```javascript
import { useEffect } from 'react'
import { supabase } from '@/lib/supabase'

function useQueueSubscription(doctorId, onUpdate) {
  useEffect(() => {
    const channel = supabase
      .channel(`queue-${doctorId}`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'queue_entries',
        filter: doctorId ? `doctor_id=eq.${doctorId}` : undefined,
      }, (payload) => {
        onUpdate(payload)
      })
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [doctorId, onUpdate])
}
```

---

## Development Setup

### Prerequisites
- Node.js 18+
- Supabase account

### Environment Variables

Create `.env` file:
```bash
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### Running the App

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Run the `supabase/master_schema.sql` script directly in your Supabase SQL Editor to establish the entire production schema, algorithms, and RLS policies.

---

## API Reference

### Authentication
- `POST /auth/v1/signup` - Register new user
- `POST /auth/v1/token?grant_type=password` - Login
- `POST /auth/v1/logout` - Logout
- `POST /auth/v1/recoverable` - Password reset

### Database Tables (via Supabase JS client)
- `supabase.from('users').select().eq('id', userId)`
- `supabase.from('patients').select().eq('user_id', userId)`
- `supabase.from('doctors').select().eq('user_id', userId)`
- `supabase.from('appointments').select().eq('patient_id', patientId)`
- `supabase.from('queue_entries').select().eq('doctor_id', doctorId)`

### RPC Calls
- `supabase.rpc('call_next_patient', { p_doctor_id })`
- `supabase.rpc('calculate_entry_priority', { p_entry })`
- `supabase.rpc('get_hospital_realtime_metrics')`

---

## Notes for AI Developers

### Key Points to Remember

1. **Database triggers auto-create profiles** - On new user signup, the `handle_new_user` trigger creates the appropriate role record.

2. **Priority scores are calculated in DB and frontend** - The trigger calculates initial score, but frontend's `queueEngine.calculatePriorityScore()` provides real-time updates.

3. **RLS policies restrict data access** - Always use the Supabase client; never query directly.

4. **Real-time updates require subscriptions** - Use the `subscribeToQueue` service method.

5. **Token format is queue-type specific** - E/Emergency, W/Walk-in, T/Ticket (appointment).

6. **Payment status tracked in appointments** - Not fully integrated in queue, but available in appointment table.

7. **Family members can book for patients** - Use `family_member_id` in appointments and queue_entries.

8. **Doctor fees are configurable** - Each doctor sets their own fees and fee_type.

### Common Patterns

- Always use UUID validation for IDs (`isUuid()` from utils/uuid.js)
- Use ErrorBoundary in App for crash recovery
- Lazy load pages with React.lazy()
- Use react-hot-toast for notifications
- Store auth state in Zustand with persist middleware

---

*Document generated for AI understanding of the MediQueue system.*