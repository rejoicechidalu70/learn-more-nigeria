export const TUTOR_LANGUAGES = [
  { id: "english", label: "Simple English", instruction: "Reply in simple, clear English." },
  { id: "pidgin", label: "Nigerian Pidgin", instruction: "Reply in natural Nigerian Pidgin English, keeping technical terms in standard English." },
  { id: "igbo", label: "Igbo", instruction: "Reply primarily in Igbo. Explain difficult school terms simply and add a short English gloss only when it helps learning." },
  { id: "yoruba", label: "Yoruba", instruction: "Reply primarily in Yoruba. Explain difficult school terms simply and add a short English gloss only when it helps learning." },
  { id: "hausa", label: "Hausa", instruction: "Reply primarily in Hausa. Explain difficult school terms simply and add a short English gloss only when it helps learning." },
  { id: "french", label: "French", instruction: "Reply in clear, beginner-friendly French. Keep formulas and technical terms accurate, explaining unfamiliar terms simply." },
  { id: "spanish", label: "Spanish", instruction: "Reply in clear, beginner-friendly Spanish. Keep formulas and technical terms accurate, explaining unfamiliar terms simply." },
  { id: "italian", label: "Italian", instruction: "Reply in clear, beginner-friendly Italian. Keep formulas and technical terms accurate, explaining unfamiliar terms simply." },
  { id: "german", label: "German", instruction: "Reply in clear, beginner-friendly German. Keep formulas and technical terms accurate, explaining unfamiliar terms simply." },
  { id: "portuguese", label: "Portuguese", instruction: "Reply in clear, beginner-friendly Portuguese. Keep formulas and technical terms accurate, explaining unfamiliar terms simply." },
  { id: "arabic", label: "Arabic", instruction: "Reply in clear Modern Standard Arabic. Keep formulas and technical terms accurate, explaining unfamiliar terms simply." },
  { id: "chinese", label: "Chinese (Mandarin)", instruction: "Reply in clear, beginner-friendly Mandarin Chinese using Simplified Chinese characters. Keep formulas and technical terms accurate." },
  { id: "korean", label: "Korean", instruction: "Reply in clear, beginner-friendly Korean. Keep formulas and technical terms accurate, explaining unfamiliar terms simply." },
] as const;

export type TutorLanguage = (typeof TUTOR_LANGUAGES)[number]["id"];

export function isTutorLanguage(value: string): value is TutorLanguage {
  return TUTOR_LANGUAGES.some((language) => language.id === value);
}

export function getTutorLanguage(id: string) {
  return TUTOR_LANGUAGES.find((language) => language.id === id) ?? TUTOR_LANGUAGES[0];
}