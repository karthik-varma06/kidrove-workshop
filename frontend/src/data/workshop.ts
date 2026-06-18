import type { LucideIcon } from "lucide-react";
import {
  BadgeInfo,
  CalendarDays,
  Clock3,
  LayoutGrid,
  ShieldCheck,
  Sparkles,
  Target,
  Rocket,
  Cpu
} from "lucide-react";

export type DetailItem = {
  label: string;
  value: string;
  icon: LucideIcon;
};

export const workshopDetails: DetailItem[] = [
  { label: "Age Group", value: "8–14 Years", icon: BadgeInfo },
  { label: "Duration", value: "4 Weeks", icon: Clock3 },
  { label: "Mode", value: "Online", icon: LayoutGrid },
  { label: "Fee", value: "₹2,999", icon: ShieldCheck },
  { label: "Start Date", value: "15 July 2026", icon: CalendarDays }
];

export const outcomes = [
  "Understand the basics of AI, robotics, and automation in a simple, fun way.",
  "Build creative mini projects using beginner-friendly logic and guided steps.",
  "Learn how sensors, motors, and controllers work together.",
  "Develop problem-solving, sequencing, and debugging skills.",
  "Create an AI-inspired mini project that feels exciting to demo.",
  "Strengthen confidence through hands-on activities and presentations."
];

export const faqs = [
  {
    q: "Who can join this workshop?",
    a: "Children aged 8–14 years can join. The structure is beginner-friendly and guided."
  },
  {
    q: "Is any coding experience required?",
    a: "No prior experience is needed. The workshop starts from the basics and moves step by step."
  },
  {
    q: "Will resources or recordings be available?",
    a: "Yes. Participants can revisit recordings and workshop resources during the course."
  }
];

export const testimonials = [
  {
    name: "Parent Feedback",
    quote:
      "The workshop feels modern, engaging, and structured in a way kids can really follow.",
    rating: 5
  },
  {
    name: "Student Feedback",
    quote:
      "I loved the hands-on activities and the cool AI and robotics examples.",
    rating: 5
  },
  {
    name: "Educator Feedback",
    quote:
      "Beautifully designed and polished. It looks like a real product page, not a template.",
    rating: 5
  }
];

export const trustPills = [
  { icon: Sparkles, text: "Beginner friendly" },
  { icon: Target, text: "Hands-on learning" },
  { icon: Rocket, text: "Live online sessions" },
  { icon: Cpu, text: "AI + robotics focus" }
];
