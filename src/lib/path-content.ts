
import { type PathConfig } from "./constants";

export type ContentSection = {
    title: string;
    subtitle?: string; // e.g. "(Respecting Intellect)"
    content: string;
    quote?: {
        text: string;
        source: string;
    };
};

export type PathContent = {
    sections: ContentSection[];
};

export const PATH_CONTENT: Record<string, PathContent> = {
    logic: {
        sections: [
            {
                title: "The Common Ground",
                subtitle: "(Respecting Intellect)",
                content: "We believe that blind faith is weak faith. The Quran constantly challenges the human mind to reflect, ponder, and reason. You value logic and causality; you believe that for every effect, there is a cause. We share this foundation. We invite you to follow the thread of causality to its ultimate conclusion.",
            },
            {
                title: "The Mercy of the Creator",
                content: "Why does this 'First Cause' matter? Because the precision of the universe suggests not just power, but Care. The sun is at the perfect distance; the water cycle is perfectly balanced. This is not the work of a cold, indifferent force, but a Merciful Sustainer (Ar-Rabb).",
                quote: {
                    text: "And He has subjected to you whatever is in the heavens and whatever is on the earth - all from Him. Indeed in that are signs for a people who give thought.",
                    source: "Quran, Surah Al-Jathiyah 45:13",
                },
            },
            {
                title: "The Evidence",
                subtitle: "(The Argument of Necessity)",
                content: "Logic dictates that an infinite regression of causes is impossible. There must be an uncaused Cause—independent, eternal, and unique. In Islam, we call this Al-Hayy Al-Qayyum (The Ever-Living, The Self-Subsisting).",
                quote: {
                    text: "Or were they created by nothing, or were they the creators [of themselves]?",
                    source: "Quran, Surah At-Tur 52:35",
                },
            },
        ],
    },
    christianity: {
        sections: [
            {
                title: "The Common Ground",
                subtitle: "(Love for Jesus)",
                content: "You love Jesus (peace be upon him). We love him too. In fact, a Muslim is not a believer unless he accepts the miraculous birth, the miracles, and the Messiah-hood of Jesus. We are not enemies in faith; we are cousins in the legacy of Abraham.",
            },
            {
                title: "The Mercy of the Creator",
                subtitle: "(Tawhid)",
                content: "God is the Most Merciful (Ar-Rahman). His mercy is so vast that He does not need a sacrifice to forgive us. He hears your prayers directly. He is closer to you than your jugular vein. He sent Jesus to guide the lost sheep of Israel back to the pure worship of the One Creator.",
            },
            {
                title: "The Evidence",
                subtitle: "(Restoring the Creed)",
                content: "The Quran came to verify the truth in the Gospel and correct the human errors that crept in later. Jesus never claimed to be God; he claimed to be sent by God. The Quran asks us to return to that pure, simple creed.",
                quote: {
                    text: "The Messiah, son of Mary, was not but a messenger; [other] messengers have passed on before him. And his mother was a supporter of truth...",
                    source: "Quran, Surah Al-Ma'idah 5:75",
                },
            },
        ],
    },
    science: {
        sections: [
            {
                title: "The Common Ground",
                subtitle: "(Observation)",
                content: "Science is the study of how God works. Islam is the study of why. There is no conflict between true science and true revelation. The first word revealed in the Quran was not 'Pray' or 'Obey'—it was 'Read' (Iqra).",
            },
            {
                title: "The Mercy of the Creator",
                subtitle: "(Provision)",
                content: "Look at the water you drink. Look at the atmosphere that shields you. The laws of physics are fine-tuned to allow life to flourish. This 'Goldilocks Zone' is an act of deliberate Mercy.",
            },
            {
                title: "The Evidence",
                subtitle: "(Scientific Consistency)",
                content: "Over 1,400 years ago, in a desert without telescopes or microscopes, the Quran described the expansion of the universe and the formation of the embryo with startling accuracy.",
                quote: {
                    text: "And the heaven We constructed with strength, and indeed, We are [its] expander.",
                    source: "Quran, Surah Adh-Dhariyat 51:47",
                },
            },
        ],
    },
};
