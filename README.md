# MediQueue - Smart Hospital Queue Management System

<p align="center">
  <img src="https://img.shields.io/badge/React-19.2.4-blue?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/Supabase-2.101.1-blue?style=for-the-badge&logo=supabase" alt="Supabase">
  <img src="https://img.shields.io/badge/TailwindCSS-3.4.19-blue?style=for-the-badge&logo=tailwind-css" alt="Tailwind">
  <img src="https://img.shields.io/badge/Vite-8.0.1-blue?style=for-the-badge&logo=vite" alt="Vite">
  <img src="https://img.shields.io/badge/TypeScript-5.4.5-blue?style=for-the-badge&logo=typescript" alt="TypeScript">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License">
  <img src="https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge" alt="Version">
</p>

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
│   (Patients / Doctors / Hospital Staff / Display Boards)           │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    React Frontend (TypeScript)                   │
│   ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐ │
│   │ Patient  │  │ Doctor  │  │ Mediator│  │ Public  │ │
│   │Dashboard│  │Dashboard│  │Dashboard│  │Display │ │
│   └──────────┘  └──────────┘  └──────────┘  └────────┘ │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Supabase Backend                             │
│   ┌────────────┐  ┌──────────┐  ┌────────────┐  ┌─────────┐ │
│   │ PostgreSQL│  │   Auth   │  │  Realtime  │  │   RLS   │ │
│   │Database  │  │   (JWT)  │  │Subscriptions│ │Policies│ │
│   └────────────┘  └──────────┘  └────────────┘  └─────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

---

## Quick Example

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

## Overview

**MediQueue** is an AI-enhanced hospital queue management system built with React, Supabase, and Tailwind CSS. It streamlines hospital operations by intelligently managing patient queues, appointments, and consultations in real-time.

### Key Features

| Feature | Description |
|---------|-------------|
| 🔐 **Authentication** | Secure login/register/forgot-password flow with Supabase Auth |
| 👨‍⚕️ **Multi-Role Access** | Separate dashboards for Patients, Doctors, and Hospital Staff |
| 📅 **Smart Appointments** | AI-powered slot generation with load balancing |
| 🚶 **Walk-in Management** | Quick patient registration for walk-in visits |
| ⏱️ **Real-time Queue** | Live queue updates with intelligent priority scoring |
| 📊 **Analytics** | Comprehensive reporting and earnings tracking |
| 📱 **Public Display** | Live queue display board for waiting areas |
| 💬 **Messaging** | Internal messaging between patients, doctors, and staff |
| 📋 **Medical Records** | Doctor consultation notes and prescriptions |
| 👨‍👩‍👧 **Family Members** | Manage family member appointments |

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

## Technology Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.4 | UI Framework |
| React Router | 7.14.0 | Routing |
| TypeScript | 5.4.5 | Type Safety |
| Zustand | 5.0.12 | State Management |
| Tailwind CSS | 3.4.19 | Styling |
| Lucide React | 1.7.0 | Icons |
| Recharts | 3.8.1 | Charts |
| React Hook Form | 7.72.1 | Form handling |
| Zod | 4.3.6 | Validation |
| date-fns | 4.1.0 | Date utilities |
| React Hot Toast | 2.6.0 | Notifications |

### Backend (Supabase)
| Service | Purpose |
|---------|---------|
| PostgreSQL | Database |
| Auth | User authentication |
| Row Level Security | Data protection |
| Realtime | Live queue updates |

### Development
| Tool | Purpose |
|------|---------|
| Vite | Build tool |
| ESLint | Code linting |
| Vitest | Testing |

---

## Project Architecture

```
mediqueue/
├── src/
│   ├── components/
│   │   ├── layout/          # DashboardLayout, Sidebar, Header, ProtectedRoute
│   │   ├── ui/              # Button, Input, Card, Modal, Avatar, Badge, Tabs, etc.
│   │   └── notifications/   # NotificationPanel
│   ├── pages/
│   │   ├── auth/            # Login, Register, ForgotPassword
│   │   ├── patient/         # Patient dashboard, appointments, queue status, records
│   │   ├── doctor/          # Doctor queue, consultation, earnings, history
│   │   ├── mediator/        # Staff operations, reports, doctor management
│   │   └── public/          # QueueDisplayBoard
│   ├── hooks/               # Custom React hooks
│   │   ├── useAuth.ts       # Authentication state management
│   │   ├── useQueue.ts      # Queue operations
│   │   ├── useAppointments.ts
│   │   ├── useRealtime.ts   # Real-time subscriptions
│   │   └── useDoctorProfile.ts
│   ├── services/            # API service layer
│   │   ├── auth.service.ts
│   │   ├── appointments.service.ts
│   │   ├── doctors.service.ts
│   │   ├── patients.service.ts
│   │   ├── queue.service.ts
│   │   ├── messages.service.ts
│   │   ├── notificationService.ts
│   │   └── earnings.service.ts
│   ├── store/               # Zustand state management
│   │   ├── authStore.ts
│   │   ├── queueStore.ts
│   │   ├── appointmentStore.ts
│   │   ├── notificationStore.ts
│   │   └── uiStore.ts
│   ├── utils/               # Utility functions
│   │   ├── queueEngine.ts   # Priority queue algorithm
│   │   ├── timeEstimator.ts # Wait time calculation
│   │   ├── slotGenerator.ts # Appointment slots
│   │   ├── validators.ts   # Form validation schemas
│   │   ├── helpers.ts      # General helpers
│   │   └── uuid.ts         # UUID validation
│   ├── lib/
│   │   └── supabase.ts     # Supabase client
│   ├── tests/               # Unit tests
│   ├── App.jsx             # Main application router
│   └── main.jsx            # React entry point
├── supabase/
│   └── master_schema.sql   # Full unified database schema
└── Configuration files
```

---

## Database Schema

### Core Tables

#### users
Extends Supabase auth.users with role information.
- `id` UUID (PK, FK to auth.users)
- `email` TEXT
- `full_name` TEXT
- `phone` TEXT
- `role` TEXT ('patient', 'doctor', 'mediator')
- `avatar_url` TEXT
- `created_at` TIMESTAMPTZ

#### patients
Patient-specific medical information.
- `id` UUID (PK)
- `user_id` UUID (FK to users)
- `date_of_birth` DATE
- `blood_type` TEXT
- `allergies` TEXT[]
- `medical_history` TEXT[]
- `emergency_contact` JSONB
- `insurance_info` JSONB

#### doctors
Doctor profiles with pricing and availability.
- `id` UUID (PK)
- `user_id` UUID (FK to users)
- `specialization` TEXT
- `license_number` TEXT
- `department` TEXT
- `consultation_avg_time` INTEGER
- `experience_years` INTEGER
- `rating` DECIMAL
- `bio` TEXT
- `availability_schedule` JSONB
- `is_available` BOOLEAN
- `education` TEXT
- `hospital_name` TEXT
- `location` TEXT
- `first_visit_fee` DECIMAL
- `follow_up_fee` DECIMAL
- `emergency_fee` DECIMAL
- `fixed_fee` DECIMAL
- `fee_type` TEXT
- `daily_capacity` INTEGER

#### appointments
Appointment scheduling with payment tracking.
- `id` UUID (PK)
- `patient_id` UUID (FK to users)
- `doctor_id` UUID (FK to doctors)
- `scheduled_time` TIMESTAMPTZ
- `visit_type` TEXT ('first_visit', 'follow_up', 'emergency')
- `symptoms` TEXT
- `status` TEXT ('pending', 'confirmed', 'completed', 'cancelled', 'no_show')
- `payment_method` TEXT
- `payment_status` TEXT
- `consultation_fee` DECIMAL
- `additional_charges` DECIMAL
- `total_amount` DECIMAL

#### queue_entries
Real-time queue management.
- `id` UUID (PK)
- `doctor_id` UUID (FK to doctors)
- `patient_id` UUID (FK to users)
- `appointment_id` UUID (FK to appointments)
- `queue_type` TEXT ('appointment', 'walk_in', 'emergency')
- `token_number` TEXT
- `priority_score` INTEGER
- `predicted_consultation_time` INTEGER
- `status` TEXT ('waiting', 'in_consultation', 'completed', 'skipped', 'no_show', 'cancelled')
- `check_in_status` BOOLEAN
- `check_in_time` TIMESTAMPTZ
- `called_at` TIMESTAMPTZ
- `completed_at` TIMESTAMPTZ
- `queue_position` INTEGER

#### medical_records
Consultation notes and prescriptions.
- `id` UUID (PK)
- `patient_id` UUID (FK to users)
- `doctor_id` UUID (FK to doctors)
- `appointment_id` UUID (FK to appointments)
- `diagnosis` TEXT
- `prescription` JSONB
- `notes` TEXT

#### messages
Internal messaging system.
- `id` UUID (PK)
- `sender_id` UUID (FK to users)
- `receiver_id` UUID (FK to users)
- `content` TEXT
- `read` BOOLEAN

#### notifications
User notifications.
- `id` UUID (PK)
- `user_id` UUID (FK to users)
- `user_role` TEXT
- `title` TEXT
- `message` TEXT
- `type` TEXT
- `is_read` BOOLEAN
- `metadata` JSONB

#### family_members
Manage patient family members.
- `id` UUID (PK)
- `patient_id` UUID (FK to patients)
- `name` TEXT
- `relationship` TEXT
- `date_of_birth` DATE

#### consultation_history
Track doctor consultation durations.
- `id` UUID (PK)
- `doctor_id` UUID (FK to doctors)
- `patient_id` UUID (FK to users)
- `queue_entry_id` UUID
- `duration_minutes` INTEGER
- `started_at` TIMESTAMPTZ
- `ended_at` TIMESTAMPTZ

#### audit_logs
System audit trail.
- `id` UUID (PK)
- `actor_id` UUID
- `action` TEXT
- `target_table` TEXT
- `target_id` UUID
- `payload` JSONB

---

## RPC Functions

### call_next_patient(p_doctor_id UUID)
Atomically completes current consultation and calls next patient in queue.

### calculate_entry_priority(p_entry queue_entries)
Calculates priority score based on queue type, waiting time, and check-in status.

### get_hospital_realtime_metrics()
Returns today's metrics: total patients, waiting, completed.

### get_user_role()
Returns user's role from JWT metadata.

---

## Queue Priority Algorithm

The intelligent queue system uses a weighted priority algorithm:

```typescript
const WEIGHTS = {
  APPOINTMENT_BASE: 100,     // Appointment patients
  WALK_IN_BASE: 60,          // Walk-in patients
  EMERGENCY_BONUS: 500,      // Emergency cases
  CHECK_IN_BONUS: 80,        // Checked-in patients
  WAITINg_TIME_PER_MIN: 1,   // Time bonus per minute
  LATENESS_PENALTY_PER_5MIN: 30,
  EARLY_ARRIVAL_BONUS: 20,   // Early birds bonus
}
```

**Priority Factors:**
- Queue type (emergency → appointment → walk-in)
- Waiting time (accumulates over time)
- Check-in status (checked-in patients get priority)
- Early arrival bonus for appointments
- Lateness penalty for late arrivals

---

## User Workflows

### Patient Flow
```
Register → Login → Book Appointment/Walk-in → Check-in → Queue → Consultation → Complete
```

### Doctor Flow
```
Login → View Queue → Call Patient → Consultation → Complete → Next Patient
```

### Staff (Mediator) Flow
```
Login → Walk-in Registration → Queue Control → Reports → Doctor Management
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- Supabase account

### Installation

```bash
# Clone the repository
git clone https://github.com/Gouravchauhan1211-coder/Mediqueue.git

# Navigate to project
cd mediqueue

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Add your Supabase credentials:
# VITE_SUPABASE_URL=your_supabase_url
# VITE_SUPABASE_ANON_KEY=your_anon_key
```

### Database Setup

```bash
# Run migrations in Supabase SQL Editor
# 2. Copy the contents of supabase/master_schema.sql
# 3. Paste and Execute in the Supabase SQL Editor
```

### Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## Security Features

- **Row Level Security (RLS)** - Database-level protection
- **Role-based Access** - Patient/Doctor/Staff separation
- **Protected Routes** - Frontend route guards
- **Secure Auth** - Supabase authentication
- **Input Validation** - Zod schema validation

---

## Responsive Design

| Device | Breakpoint |
|--------|-----------|
| Mobile | < 640px |
| Tablet | 640px - 1024px |
| Desktop | > 1024px |

---

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## License

MIT License - see [LICENSE](LICENSE) for details.

---

## Author

**Gourav Chauhan**
- GitHub: [@Gouravchauhan1211-coder](https://github.com/Gouravchauhan1211-coder)
- Email: gouravchauhan1211@gmail.com

---

<p align="center">
  Made with ❤️ by Gourav Chauhan
</p>