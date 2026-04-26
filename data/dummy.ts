import type { ProjectData } from "@/types";

export const projectData: ProjectData = {
  "projectId": "11",
  "folder": "11-revella-clinic",
  "appName": "Revella Clinic",
  "domain": "Clinic Management",
  "heroHeadline": "Modern healthcare administration",
  "heroSubtitle": "Manage patient records, doctor schedules, and consultation queues efficiently and securely.",
  "features": [
    {
      "icon": "Stethoscope",
      "title": "Doctor Schedules",
      "description": "Organize shifts and availability for multiple healthcare practitioners."
    },
    {
      "icon": "UserPlus",
      "title": "Patient Queue",
      "description": "Keep the waiting room organized with live status updates."
    },
    {
      "icon": "FilePlus",
      "title": "Medical Records",
      "description": "Quickly access patient history before they enter the consultation room."
    },
    {
      "icon": "CalendarHeart",
      "title": "Easy Appointments",
      "description": "Book follow-ups and new consultations without hassle."
    }
  ],
  "stats": [
    {
      "label": "Patients Today",
      "value": "42",
      "trend": "+4"
    },
    {
      "label": "Active Doctors",
      "value": "5",
      "trend": "0"
    },
    {
      "label": "Avg Wait Time",
      "value": "18 mins",
      "trend": "-2m"
    },
    {
      "label": "Consultations",
      "value": "38",
      "trend": "+5%"
    }
  ],
  "tableColumns": [
    {
      "key": "patient",
      "label": "Patient"
    },
    {
      "key": "doctor",
      "label": "Doctor"
    },
    {
      "key": "date",
      "label": "Date"
    },
    {
      "key": "time",
      "label": "Time"
    },
    {
      "key": "type",
      "label": "Type"
    },
    {
      "key": "status",
      "label": "Status"
    }
  ],
  "tableRows": [
    {
      "id": "APT-001",
      "patient": "Bpk. Hendra",
      "doctor": "Dr. Sarah Lestari",
      "date": "2026-04-26",
      "time": "08:30 AM",
      "type": "General Checkup",
      "status": "Completed"
    },
    {
      "id": "APT-002",
      "patient": "Ibu Ratna",
      "doctor": "Dr. Sarah Lestari",
      "date": "2026-04-26",
      "time": "09:00 AM",
      "type": "Follow-up",
      "status": "In Progress"
    },
    {
      "id": "APT-003",
      "patient": "Anton Wibowo",
      "doctor": "Dr. Budi Gunawan (Dentist)",
      "date": "2026-04-26",
      "time": "09:15 AM",
      "type": "Dental Cleaning",
      "status": "Scheduled"
    },
    {
      "id": "APT-004",
      "patient": "Siska",
      "doctor": "Dr. Andi Pratama",
      "date": "2026-04-26",
      "time": "10:00 AM",
      "type": "Consultation",
      "status": "Scheduled"
    },
    {
      "id": "APT-005",
      "patient": "Doni",
      "doctor": "Dr. Sarah Lestari",
      "date": "2026-04-26",
      "time": "10:30 AM",
      "type": "Vaccination",
      "status": "No Show"
    },
    {
      "id": "APT-006",
      "patient": "Nenek Sumiati",
      "doctor": "Dr. Andi Pratama",
      "date": "2026-04-26",
      "time": "11:00 AM",
      "type": "Routine Checkup",
      "status": "Scheduled"
    },
    {
      "id": "APT-007",
      "patient": "Keluarga Rahman",
      "doctor": "Dr. Sarah Lestari",
      "date": "2026-04-27",
      "time": "08:00 AM",
      "type": "Medical Checkup",
      "status": "Scheduled"
    },
    {
      "id": "APT-008",
      "patient": "Kevin",
      "doctor": "Dr. Budi Gunawan (Dentist)",
      "date": "2026-04-27",
      "time": "13:00 PM",
      "type": "Tooth Extraction",
      "status": "Scheduled"
    }
  ],
  "statuses": [
    "Scheduled",
    "In Progress",
    "Completed",
    "No Show"
  ],
  "ctaHeadline": "Improve your clinic operations",
  "ctaSubtitle": "Provide better care by spending less time on paperwork.",
  "ctaButtonText": "Open Dashboard",
  "readmeDescription": "A clinic management system focused on doctor scheduling, patient queues, and appointment tracking.",
  "readmeFeaturesList": [
    "Doctor availability tracking",
    "Patient queue management",
    "Medical consultation statuses",
    "Clean healthcare-oriented UI"
  ],
  "theme": {
    "heroLayout": "left",
    "navStyle": "gradient",
    "cardStyle": "accent",
    "primary": "#0284c7",
    "secondary": "#38bdf8",
    "accent": "#f0f9ff",
    "background": "#ffffff",
    "text": "#0c4a6e",
    "heroGradient": "linear-gradient(135deg, rgba(2, 132, 199, 0.98) 0%, rgba(56, 189, 248, 0.88) 100%)",
    "heroGlow": "radial-gradient(circle at 15% 15%, rgba(56, 189, 248, 0.36) 0%, transparent 42%)",
    "heroEdge": "radial-gradient(circle at 90% 10%, rgba(240, 249, 255, 0.14) 0%, transparent 28%)",
    "surface": "rgba(2, 132, 199, 0.05)",
    "surfaceStrong": "rgba(2, 132, 199, 0.08)",
    "border": "rgba(2, 132, 199, 0.12)",
    "borderStrong": "rgba(2, 132, 199, 0.22)",
    "softText": "rgba(12, 74, 110, 0.72)",
    "primarySoft": "rgba(2, 132, 199, 0.12)",
    "secondarySoft": "rgba(56, 189, 248, 0.12)",
    "secondaryStrong": "rgba(56, 189, 248, 0.18)",
    "accentSoft": "rgba(240, 249, 255, 0.8)"
  }
};
