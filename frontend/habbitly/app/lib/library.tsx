import { ReactNode } from "react";

export type IconKey = "spark" | "pulse" | "leaf" | "book" | "target" | "sun";

export type HabitCategory = "Health" | "Mind" | "Lifestyle" | "Social" | "Creative" | "Work" | "Finance" | "Learning" | "Mindfulness" | "Fitness";

export const categories: HabitCategory[] = [
  "Health",
  "Mind",
  "Lifestyle",
  "Social",
  "Finance",
  "Creative",
  "Learning",
  "Fitness",
  "Mindfulness",
  "Work"
];

export type HabitActivity = {
  id: string;
  name: string;
  description: string;
  category: HabitCategory;
  icon: string;
};

export const starterActivities: HabitActivity[] = [
        {
          "id": "drink-2l-water",
          "name": "Drink 2L Water",
          "description": "Stay hydrated by drinking at least 2 liters of water.",
          "category": "Health",
          "icon": "💊"
        },
        {
          "id": "sleep-8-hours",
          "name": "Sleep 8 Hours",
          "description": "Get at least 8 hours of quality sleep.",
          "category": "Health",
          "icon": "💊"
        },
        {
          "id": "take-vitamins",
          "name": "Take Vitamins",
          "description": "Take your daily multivitamin / supplements.",
          "category": "Health",
          "icon": "💊"
        },
        {
          "id": "balanced-meals",
          "name": "Balanced Meals",
          "description": "Eat balanced meals with proteins, carbs, and fats.",
          "category": "Health",
          "icon": "💊"
        },
        {
          "id": "limit-sugar-intake",
          "name": "Limit Sugar Intake",
          "description": "Avoid sugary snacks and beverages today.",
          "category": "Health",
          "icon": "💊"
        },
        {
          "id": "regular-check-up",
          "name": "Regular Check-up",
          "description": "Schedule or perform a health check or self-exam.",
          "category": "Health",
          "icon": "💊"
        },
        {
          "id": "hydrating-snack",
          "name": "Hydrating Snack",
          "description": "Include fruits/veggies that increase hydration.",
          "category": "Health",
          "icon": "💊"
        },
        {
          "id": "daily-standup",
          "name": "Daily Standup",
          "description": "Attend or run the daily standup meeting.",
          "category": "Work",
          "icon": "💼"
        },
        {
          "id": "complete-assigned-tasks",
          "name": "Complete Assigned Tasks",
          "description": "Finish the tasks assigned for the day.",
          "category": "Work",
          "icon": "💼"
        },
        {
          "id": "check-emails",
          "name": "Check Emails",
          "description": "Review and respond to important emails.",
          "category": "Work",
          "icon": "💼"
        },
        {
          "id": "attend-meetings",
          "name": "Attend Meetings",
          "description": "Participate in scheduled meetings.",
          "category": "Work",
          "icon": "💼"
        },
        {
          "id": "plan-tomorrow",
          "name": "Plan Tomorrow",
          "description": "Prepare tasks and priorities for the next day.",
          "category": "Work",
          "icon": "💼"
        },
        {
          "id": "focus-block",
          "name": "Focus Block",
          "description": "Do an uninterrupted focus session.",
          "category": "Work",
          "icon": "💼"
        },
        {
          "id": "update-roadmap",
          "name": "Update Roadmap",
          "description": "Update project roadmap or progress notes.",
          "category": "Work",
          "icon": "💼"
        },
        {
          "id": "1-hour-reading",
          "name": "1 Hour Reading",
          "description": "Read technical or personal-development material for 1 hour.",
          "category": "Learning",
          "icon": "📘"
        },
        {
          "id": "coding-practice",
          "name": "Coding Practice",
          "description": "Solve coding problems or work on projects.",
          "category": "Learning",
          "icon": "📘"
        },
        {
          "id": "online-course",
          "name": "Online Course",
          "description": "Complete a module from an online course.",
          "category": "Learning",
          "icon": "📘"
        },
        {
          "id": "revision-notes",
          "name": "Revision Notes",
          "description": "Write or review revision notes.",
          "category": "Learning",
          "icon": "📘"
        },
        {
          "id": "flashcards-review",
          "name": "Flashcards Review",
          "description": "Review spaced-repetition flashcards.",
          "category": "Learning",
          "icon": "📘"
        },
        {
          "id": "teach-someone",
          "name": "Teach Someone",
          "description": "Explain a concept you learned.",
          "category": "Learning",
          "icon": "📘"
        },
        {
          "id": "read-research-paper",
          "name": "Read Research Paper",
          "description": "Read and summarize a research article.",
          "category": "Learning",
          "icon": "📘"
        },
        {
          "id": "talk-to-a-friend",
          "name": "Talk to a Friend",
          "description": "Call or message a friend and catch up.",
          "category": "Social",
          "icon": "👥"
        },
        {
          "id": "family-time",
          "name": "Family Time",
          "description": "Spend quality time with family.",
          "category": "Social",
          "icon": "👥"
        },
        {
          "id": "networking-call",
          "name": "Networking Call",
          "description": "Have a professional networking conversation.",
          "category": "Social",
          "icon": "👥"
        },
        {
          "id": "social-media-limit",
          "name": "Social Media Limit",
          "description": "Limit social media usage to healthy boundaries.",
          "category": "Social",
          "icon": "👥"
        },
        {
          "id": "random-act-of-kindness",
          "name": "Random Act of Kindness",
          "description": "Do something kind for someone.",
          "category": "Social",
          "icon": "👥"
        },
        {
          "id": "join-community",
          "name": "Join Community",
          "description": "Join an online/offline community event.",
          "category": "Social",
          "icon": "👥"
        },
        {
          "id": "reconnect-with-old-contact",
          "name": "Reconnect With Old Contact",
          "description": "Reach out to someone you haven't spoken to.",
          "category": "Social",
          "icon": "👥"
        },
        {
          "id": "drawing",
          "name": "Drawing",
          "description": "Spend time drawing or sketching.",
          "category": "Creative",
          "icon": "🎨"
        },
        {
          "id": "writing-journal",
          "name": "Writing Journal",
          "description": "Write a journal entry.",
          "category": "Creative",
          "icon": "🎨"
        },
        {
          "id": "photography",
          "name": "Photography",
          "description": "Practice photography or edit photos.",
          "category": "Creative",
          "icon": "🎨"
        },
        {
          "id": "music-practice",
          "name": "Music Practice",
          "description": "Practice an instrument.",
          "category": "Creative",
          "icon": "🎨"
        },
        {
          "id": "creative-prompt",
          "name": "Creative Prompt",
          "description": "Complete a short creative prompt.",
          "category": "Creative",
          "icon": "🎨"
        },
        {
          "id": "collaboration",
          "name": "Collaboration",
          "description": "Work on a creative piece with someone.",
          "category": "Creative",
          "icon": "🎨"
        },
        {
          "id": "portfolio-update",
          "name": "Portfolio Update",
          "description": "Update your creative portfolio.",
          "category": "Creative",
          "icon": "🎨"
        },
        {
          "id": "track-expenses",
          "name": "Track Expenses",
          "description": "Log all expenses.",
          "category": "Finance",
          "icon": "💰"
        },
        {
          "id": "no-spend-day",
          "name": "No-Spend Day",
          "description": "Have a day with no discretionary spending.",
          "category": "Finance",
          "icon": "💰"
        },
        {
          "id": "savings-deposit",
          "name": "Savings Deposit",
          "description": "Transfer money into savings.",
          "category": "Finance",
          "icon": "💰"
        },
        {
          "id": "portfolio-review",
          "name": "Portfolio Review",
          "description": "Review your investment performance.",
          "category": "Finance",
          "icon": "💰"
        },
        {
          "id": "budget-check",
          "name": "Budget Check",
          "description": "Review and adjust your budget.",
          "category": "Finance",
          "icon": "💰"
        },
        {
          "id": "bill-payment",
          "name": "Bill Payment",
          "description": "Pay due bills or set reminders.",
          "category": "Finance",
          "icon": "💰"
        },
        {
          "id": "coupon-deal-hunt",
          "name": "Coupon Deal Hunt",
          "description": "Look for discounts or deals.",
          "category": "Finance",
          "icon": "💰"
        },
        {
          "id": "meditation-15-min",
          "name": "Meditation 15 Min",
          "description": "Meditate for at least 15 minutes.",
          "category": "Mindfulness",
          "icon": "🧘"
        },
        {
          "id": "deep-breathing",
          "name": "Deep Breathing",
          "description": "Practice deep breathing exercises.",
          "category": "Mindfulness",
          "icon": "🧘"
        },
        {
          "id": "gratitude-list",
          "name": "Gratitude List",
          "description": "Write down things you're grateful for.",
          "category": "Mindfulness",
          "icon": "🧘"
        },
        {
          "id": "nature-walk",
          "name": "Nature Walk",
          "description": "Take a mindful walk outdoors.",
          "category": "Mindfulness",
          "icon": "🧘"
        },
        {
          "id": "digital-detox-hour",
          "name": "Digital Detox Hour",
          "description": "Spend one hour without screens.",
          "category": "Mindfulness",
          "icon": "🧘"
        },
        {
          "id": "body-scan",
          "name": "Body Scan",
          "description": "Perform a body-scan relaxation.",
          "category": "Mindfulness",
          "icon": "🧘"
        },
        {
          "id": "mindful-eating",
          "name": "Mindful Eating",
          "description": "Eat a meal with full presence.",
          "category": "Mindfulness",
          "icon": "🧘"
        },
        {
          "id": "workout",
          "name": "Workout",
          "description": "Complete a workout session.",
          "category": "Fitness",
          "icon": "🏋️"
        },
        {
          "id": "stretching",
          "name": "Stretching",
          "description": "Do a stretching routine.",
          "category": "Fitness",
          "icon": "🏋️"
        },
        {
          "id": "steps-goal",
          "name": "Steps Goal",
          "description": "Achieve your daily steps goal.",
          "category": "Fitness",
          "icon": "🏋️"
        },
        {
          "id": "yoga",
          "name": "Yoga",
          "description": "Practice a yoga session.",
          "category": "Fitness",
          "icon": "🏋️"
        },
        {
          "id": "hiit-session",
          "name": "HIIT Session",
          "description": "High intensity interval training.",
          "category": "Fitness",
          "icon": "🏋️"
        },
        {
          "id": "walk-after-meal",
          "name": "Walk After Meal",
          "description": "Take a walk after meals.",
          "category": "Fitness",
          "icon": "🏋️"
        },
        {
          "id": "core-workout",
          "name": "Core Workout",
          "description": "Train your core muscles.",
          "category": "Fitness",
          "icon": "🏋️"
        }
      ];

export const categoryTokens: Record<
  HabitCategory,
  { text: string; pill: string; surface: string; bar: string }
> = {
  Health: {
    text: "text-emerald-600",
    pill: "bg-emerald-50 text-emerald-700",
    surface: "bg-emerald-100/50",
    bar: "bg-emerald-400",
  },
  Mind: {
    text: "text-indigo-600",
    pill: "bg-indigo-50 text-indigo-700",
    surface: "bg-indigo-100/50",
    bar: "bg-indigo-400",
  },
  Lifestyle: {
    text: "text-amber-600",
    pill: "bg-amber-50 text-amber-700",
    surface: "bg-amber-100/50",
    bar: "bg-amber-400",
  },
  Social: {
    text: "text-rose-600",
    pill: "bg-rose-50 text-rose-700",
    surface: "bg-rose-100/50",
    bar: "bg-rose-400",
  },
};

export const IconBadge = ({
  icon,
  compact = false,
}: {
  icon: IconKey;
  compact?: boolean;
}) => {
  const glyph = iconRegistry[icon]?.glyph;
  return (
    <span
      className={`flex items-center justify-center rounded-2xl bg-white text-slate-700 shadow-inner shadow-white/50 ${
        compact ? "h-10 w-10" : "h-12 w-12"
      }`}
    >
      {glyph}
    </span>
  );
};

export const WeeklyActivities = [
    {
      "id": "e1a424ec-7fd9-46b3-8e8a-ac4cbc5ba2a9",
      "activityId": "focus-block",
      "day": "Mon",
      "startTime": "08:00",
      "endTime": "09:00",
      "completed": false
    },
    {
      "id": "36231053-485a-48d1-b164-b2b1e3d3f09c",
      "activityId": "steps-goal",
      "day": "Mon",
      "startTime": "09:00",
      "endTime": "10:00",
      "completed": false
    },
    {
      "id": "ea9d65a0-4404-4d37-817b-61f0f6e6040e",
      "activityId": "family-time",
      "day": "Mon",
      "startTime": "10:00",
      "endTime": "11:00",
      "completed": false
    },
    {
      "id": "676533c1-d977-4ee5-a9c9-4792357a4431",
      "activityId": "teach-someone",
      "day": "Mon",
      "startTime": "11:00",
      "endTime": "12:00",
      "completed": false
    },
    {
      "id": "133ceb18-07e4-421f-a94b-bf04c2cd189a",
      "activityId": "bill-payment",
      "day": "Mon",
      "startTime": "12:00",
      "endTime": "13:00",
      "completed": false
    },
    {
      "id": "7c2b8fc4-084e-4832-bd6a-b8ca650c8a86",
      "activityId": "yoga",
      "day": "Mon",
      "startTime": "13:00",
      "endTime": "14:00",
      "completed": false
    },
    {
      "id": "e8cb43ce-c0d3-4536-9c51-861dca54321e",
      "activityId": "complete-assigned-tasks",
      "day": "Mon",
      "startTime": "14:00",
      "endTime": "15:00",
      "completed": false
    },
    {
      "id": "ef112ced-595b-4902-a4c0-e6624bbf5163",
      "activityId": "balanced-meals",
      "day": "Mon",
      "startTime": "15:00",
      "endTime": "16:00",
      "completed": false
    },
    {
      "id": "0c6bb53d-1330-4f48-98ed-04965516598b",
      "activityId": "digital-detox-hour",
      "day": "Mon",
      "startTime": "16:00",
      "endTime": "17:00",
      "completed": false
    },
    {
      "id": "e4f80bfc-efe9-4aa5-8b94-80aff8bed1d2",
      "activityId": "attend-meetings",
      "day": "Mon",
      "startTime": "17:00",
      "endTime": "18:00",
      "completed": false
    },
    {
      "id": "527469e0-d550-46e3-bc37-f53813999339",
      "activityId": "digital-detox-hour",
      "day": "Tue",
      "startTime": "08:00",
      "endTime": "09:00",
      "completed": false
    },
    {
      "id": "09ccd4db-89a2-4475-b972-ed82500bf09e",
      "activityId": "family-time",
      "day": "Tue",
      "startTime": "09:00",
      "endTime": "10:00",
      "completed": false
    },
    {
      "id": "ad205e70-d375-4a55-ada2-d8ec0f7e260f",
      "activityId": "regular-check-up",
      "day": "Tue",
      "startTime": "10:00",
      "endTime": "11:00",
      "completed": false
    },
    {
      "id": "0552f74c-82b7-475f-bd19-a5f6659e0b73",
      "activityId": "coding-practice",
      "day": "Tue",
      "startTime": "11:00",
      "endTime": "12:00",
      "completed": false
    },
    {
      "id": "85f9a715-2d38-47c0-8a59-9e9a4141d772",
      "activityId": "take-vitamins",
      "day": "Tue",
      "startTime": "12:00",
      "endTime": "13:00",
      "completed": false
    },
    {
      "id": "fd235c42-4f77-4ce4-8295-93e0ca2ce414",
      "activityId": "stretching",
      "day": "Tue",
      "startTime": "13:00",
      "endTime": "14:00",
      "completed": false
    },
    {
      "id": "280b1f64-d8ba-481a-af2c-efeae2954c72",
      "activityId": "core-workout",
      "day": "Tue",
      "startTime": "14:00",
      "endTime": "15:00",
      "completed": false
    },
    {
      "id": "b4b81bdf-304e-4282-b4bb-4912d3a573b0",
      "activityId": "balanced-meals",
      "day": "Tue",
      "startTime": "15:00",
      "endTime": "16:00",
      "completed": false
    },
    {
      "id": "114e285d-6bdc-477d-9452-8f0be9e6f7e7",
      "activityId": "walk-after-meal",
      "day": "Tue",
      "startTime": "16:00",
      "endTime": "17:00",
      "completed": false
    },
    {
      "id": "4d113e7e-1a74-425a-ad47-6b1f5ca87918",
      "activityId": "hiit-session",
      "day": "Tue",
      "startTime": "17:00",
      "endTime": "18:00",
      "completed": false
    },
    {
      "id": "4473258a-cb3d-440e-b59e-7342600c0f5a",
      "activityId": "regular-check-up",
      "day": "Wed",
      "startTime": "08:00",
      "endTime": "09:00",
      "completed": false
    },
    {
      "id": "bbf75091-b38a-4e76-82bd-ef06cec120e3",
      "activityId": "networking-call",
      "day": "Wed",
      "startTime": "09:00",
      "endTime": "10:00",
      "completed": false
    },
    {
      "id": "543d6c69-a115-425d-b264-3d0872bfe40a",
      "activityId": "drawing",
      "day": "Wed",
      "startTime": "10:00",
      "endTime": "11:00",
      "completed": false
    },
    {
      "id": "f0ec6c20-56ad-4fd9-bece-125c5bd98955",
      "activityId": "coupon-deal-hunt",
      "day": "Wed",
      "startTime": "11:00",
      "endTime": "12:00",
      "completed": false
    },
    {
      "id": "04fde128-bcd0-43cd-9082-bb4f063ec2c5",
      "activityId": "portfolio-update",
      "day": "Wed",
      "startTime": "12:00",
      "endTime": "13:00",
      "completed": false
    },
    {
      "id": "8ddfac04-7b63-49f1-8f9e-03cab1eead0b",
      "activityId": "sleep-8-hours",
      "day": "Wed",
      "startTime": "13:00",
      "endTime": "14:00",
      "completed": false
    },
    {
      "id": "50927d7e-091c-4277-9e18-3a310ad33903",
      "activityId": "complete-assigned-tasks",
      "day": "Wed",
      "startTime": "14:00",
      "endTime": "15:00",
      "completed": false
    },
    {
      "id": "05a2b4ac-3c47-4b05-9c21-e37d424fa5c7",
      "activityId": "creative-prompt",
      "day": "Wed",
      "startTime": "15:00",
      "endTime": "16:00",
      "completed": false
    },
    {
      "id": "61e22e4e-9e46-4aeb-a783-686c8e55cbd4",
      "activityId": "collaboration",
      "day": "Wed",
      "startTime": "16:00",
      "endTime": "17:00",
      "completed": false
    },
    {
      "id": "ea20991b-ac9f-488e-9511-207e096a3164",
      "activityId": "teach-someone",
      "day": "Wed",
      "startTime": "17:00",
      "endTime": "18:00",
      "completed": false
    },
    {
      "id": "3321bd91-4f67-4588-b7f5-3583976d84dc",
      "activityId": "complete-assigned-tasks",
      "day": "Thu",
      "startTime": "08:00",
      "endTime": "09:00",
      "completed": false
    },
    {
      "id": "4690f35f-7c8e-4092-a476-024c2c37a339",
      "activityId": "meditation-15-min",
      "day": "Thu",
      "startTime": "09:00",
      "endTime": "10:00",
      "completed": false
    },
    {
      "id": "d6cc9caf-9bf4-4cbd-9b36-17728cf6a87d",
      "activityId": "drink-2l-water",
      "day": "Thu",
      "startTime": "10:00",
      "endTime": "11:00",
      "completed": false
    },
    {
      "id": "dbb13fc3-dde5-4976-aff3-91867ef88682",
      "activityId": "regular-check-up",
      "day": "Thu",
      "startTime": "11:00",
      "endTime": "12:00",
      "completed": false
    },
    {
      "id": "ed93a203-ae6a-4b64-a1aa-08927fd7c253",
      "activityId": "core-workout",
      "day": "Thu",
      "startTime": "12:00",
      "endTime": "13:00",
      "completed": false
    },
    {
      "id": "302319c2-1bb2-40ef-9b02-855a71885510",
      "activityId": "check-emails",
      "day": "Thu",
      "startTime": "13:00",
      "endTime": "14:00",
      "completed": false
    },
    {
      "id": "0b0ee8fb-9f8f-43f3-a9c8-c39339b4dcb9",
      "activityId": "teach-someone",
      "day": "Thu",
      "startTime": "14:00",
      "endTime": "15:00",
      "completed": false
    },
    {
      "id": "d0d6a286-cc77-4280-9b41-679026dd236b",
      "activityId": "music-practice",
      "day": "Thu",
      "startTime": "15:00",
      "endTime": "16:00",
      "completed": false
    },
    {
      "id": "298bf08a-eb99-4b42-9c87-93410d5dcc9d",
      "activityId": "networking-call",
      "day": "Thu",
      "startTime": "16:00",
      "endTime": "17:00",
      "completed": false
    },
    {
      "id": "166343fa-162d-459c-a15d-1838fc20605a",
      "activityId": "talk-to-a-friend",
      "day": "Thu",
      "startTime": "17:00",
      "endTime": "18:00",
      "completed": false
    },
    {
      "id": "26090773-030a-4087-b522-e9fb7f88eb52",
      "activityId": "read-research-paper",
      "day": "Fri",
      "startTime": "08:00",
      "endTime": "09:00",
      "completed": false
    },
    {
      "id": "fbbae20f-1d07-4090-8d18-239221df8ad5",
      "activityId": "talk-to-a-friend",
      "day": "Fri",
      "startTime": "09:00",
      "endTime": "10:00",
      "completed": false
    },
    {
      "id": "1561e95f-e58d-4dab-8ae7-802afa639266",
      "activityId": "steps-goal",
      "day": "Fri",
      "startTime": "10:00",
      "endTime": "11:00",
      "completed": false
    },
    {
      "id": "b8326d6b-01ca-4d0e-bc51-ab59a8c54ee9",
      "activityId": "take-vitamins",
      "day": "Fri",
      "startTime": "11:00",
      "endTime": "12:00",
      "completed": false
    },
    {
      "id": "7b282cb6-2069-402f-8950-9a09217dd961",
      "activityId": "track-expenses",
      "day": "Fri",
      "startTime": "12:00",
      "endTime": "13:00",
      "completed": false
    },
    {
      "id": "1cb9dadc-0187-4495-9610-204a4fe5e0aa",
      "activityId": "hiit-session",
      "day": "Fri",
      "startTime": "13:00",
      "endTime": "14:00",
      "completed": false
    },
    {
      "id": "54bce80b-1bf9-4363-b36f-3b492af95d20",
      "activityId": "1-hour-reading",
      "day": "Fri",
      "startTime": "14:00",
      "endTime": "15:00",
      "completed": false
    },
    {
      "id": "4a0fb7e1-4baf-4ae2-90e9-bf85cc98edf3",
      "activityId": "join-community",
      "day": "Fri",
      "startTime": "15:00",
      "endTime": "16:00",
      "completed": false
    },
    {
      "id": "d06c5de7-1fce-411b-bc48-2344fdb21ec0",
      "activityId": "regular-check-up",
      "day": "Fri",
      "startTime": "16:00",
      "endTime": "17:00",
      "completed": false
    },
    {
      "id": "f75455a2-eee2-4e42-ad04-3aeadc6a6a97",
      "activityId": "drawing",
      "day": "Fri",
      "startTime": "17:00",
      "endTime": "18:00",
      "completed": false
    },
    {
      "id": "c02fd4ee-8d55-4ab5-8fbd-c7c1a99d77f0",
      "activityId": "workout",
      "day": "Sat",
      "startTime": "08:00",
      "endTime": "09:00",
      "completed": false
    },
    {
      "id": "e322db51-1506-4f6d-bafd-ee642479ffd7",
      "activityId": "balanced-meals",
      "day": "Sat",
      "startTime": "09:00",
      "endTime": "10:00",
      "completed": false
    },
    {
      "id": "f762b75f-a7d7-4f08-9a78-8f40c63b9cf0",
      "activityId": "gratitude-list",
      "day": "Sat",
      "startTime": "10:00",
      "endTime": "11:00",
      "completed": false
    },
    {
      "id": "4ae59537-7498-4bea-95c4-26d1f9121bc9",
      "activityId": "read-research-paper",
      "day": "Sat",
      "startTime": "11:00",
      "endTime": "12:00",
      "completed": false
    },
    {
      "id": "249122d9-8e25-4d4b-b542-09553240ad70",
      "activityId": "regular-check-up",
      "day": "Sat",
      "startTime": "12:00",
      "endTime": "13:00",
      "completed": false
    },
    {
      "id": "765eec88-e736-4036-92ee-e618a27ade40",
      "activityId": "bill-payment",
      "day": "Sat",
      "startTime": "13:00",
      "endTime": "14:00",
      "completed": false
    },
    {
      "id": "91e3de7a-91ee-4ce0-bce2-6561f34cb7e6",
      "activityId": "hydrating-snack",
      "day": "Sat",
      "startTime": "14:00",
      "endTime": "15:00",
      "completed": false
    },
    {
      "id": "5f0272a4-3f50-4c2c-ba12-0479deaacc73",
      "activityId": "digital-detox-hour",
      "day": "Sat",
      "startTime": "15:00",
      "endTime": "16:00",
      "completed": false
    },
    {
      "id": "3a3ae0a7-a94a-4801-ad3e-0d00f3136b47",
      "activityId": "limit-sugar-intake",
      "day": "Sat",
      "startTime": "16:00",
      "endTime": "17:00",
      "completed": false
    },
    {
      "id": "7568bc57-00e1-4947-9ee3-c73776cf3880",
      "activityId": "drawing",
      "day": "Sat",
      "startTime": "17:00",
      "endTime": "18:00",
      "completed": false
    },
    {
      "id": "46aaa1a3-0e67-4a8c-8254-292d329edfb3",
      "activityId": "no-spend-day",
      "day": "Sun",
      "startTime": "08:00",
      "endTime": "09:00",
      "completed": false
    },
    {
      "id": "f63b7a7a-6fc6-4a3c-bad0-a6edde0ec8c6",
      "activityId": "music-practice",
      "day": "Sun",
      "startTime": "09:00",
      "endTime": "10:00",
      "completed": false
    },
    {
      "id": "3fa75e82-ec67-490f-a42c-13c61f5e8a77",
      "activityId": "digital-detox-hour",
      "day": "Sun",
      "startTime": "10:00",
      "endTime": "11:00",
      "completed": false
    },
    {
      "id": "a9eaa76b-b657-4244-9691-b9555e8bc038",
      "activityId": "take-vitamins",
      "day": "Sun",
      "startTime": "11:00",
      "endTime": "12:00",
      "completed": false
    },
    {
      "id": "bcea2ecf-68f6-42e8-bd2b-5ccc722776d5",
      "activityId": "sleep-8-hours",
      "day": "Sun",
      "startTime": "12:00",
      "endTime": "13:00",
      "completed": false
    },
    {
      "id": "ba69cd2f-eabf-4eef-9394-77c49a13bb8f",
      "activityId": "creative-prompt",
      "day": "Sun",
      "startTime": "13:00",
      "endTime": "14:00",
      "completed": false
    },
    {
      "id": "9360a2f6-4025-41b1-b33a-7ec06c347fbe",
      "activityId": "attend-meetings",
      "day": "Sun",
      "startTime": "14:00",
      "endTime": "15:00",
      "completed": false
    },
    {
      "id": "1d93e99a-882c-4c7e-a907-de8e5edda87a",
      "activityId": "flashcards-review",
      "day": "Sun",
      "startTime": "15:00",
      "endTime": "16:00",
      "completed": false
    },
    {
      "id": "7df63c8c-1c2d-4fc0-b8f9-f92abc178f83",
      "activityId": "collaboration",
      "day": "Sun",
      "startTime": "16:00",
      "endTime": "17:00",
      "completed": false
    },
    {
      "id": "3559d749-208a-4407-a615-c31c5529038a",
      "activityId": "body-scan",
      "day": "Sun",
      "startTime": "17:00",
      "endTime": "18:00",
      "completed": false
    }
  ];