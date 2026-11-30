// Editable presentation configuration — change only here
export const TEACHER_NAME = "Dr. Sajjad Mohmand"
export const PRESENTATION_TITLE = "Low Agricultural Production in Pakistan"
export const WELCOME_AUDIO = "/welcome-voice.mp3"
export const AUTO_ADVANCE_DELAY = 6000

export const WELCOME_LINES = {
  eyebrow: "AN HONOUR TO WELCOME",
  respected: "RESPECTED",
  subtitle: "Welcome to our presentation.",
  cta: "Let's begin this journey.",
}

export const SPEECH_FALLBACK_TEXT = `Respected ${TEACHER_NAME}, welcome to our presentation on ${PRESENTATION_TITLE}. Let's begin this journey.`

// PRESENTATION_CONFIG — centralized for Phase 3 (reuse teacherName)
export const PRESENTATION_CONFIG = {
  presenterName: "Fawad Khan",
  presenterPhoto: "", // leave empty for initials avatar — or add URL e.g. "https://..."
  teacherName: TEACHER_NAME,
  presentationTitle: PRESENTATION_TITLE,
  topics: [
    "Introduction — Why Agriculture Matters",
    "Traditional Farming Methods",
    "Water Shortage & Irrigation",
    "Small & Fragmented Land Holdings",
    "Pests & Plant Diseases",
    "High Cost of Agricultural Inputs",
    "Climate Change & Natural Disasters",
    "Lack of Education and Training",
    "Remedies — Modern Machinery & Better Irrigation",
    "Remedies — Quality Seeds, Training & Climate Resilience",
    "Conclusion — Water, Knowledge, Technology & Support",
  ],
}
