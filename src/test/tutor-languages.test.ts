import { describe, expect, test } from "bun:test";
import { getTutorLanguage, isTutorLanguage, TUTOR_LANGUAGES } from "../lib/data/tutor-languages";

describe("Tutor response languages", () => {
  test("includes every language-learning course plus Simple English", () => {
    expect(TUTOR_LANGUAGES.map((language) => language.id)).toEqual([
      "english", "pidgin", "igbo", "yoruba", "hausa", "french", "spanish", "italian", "german", "portuguese", "arabic", "chinese", "korean",
    ]);
    expect(TUTOR_LANGUAGES.every((language) => language.instruction.length > 0)).toBe(true);
  });

  test("accepts catalog languages and safely falls back for an unknown saved value", () => {
    expect(isTutorLanguage("spanish")).toBe(true);
    expect(isTutorLanguage("unknown")).toBe(false);
    expect(getTutorLanguage("unknown").id).toBe("english");
  });
});