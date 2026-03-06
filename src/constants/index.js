// ─── REPLACE THIS with your Google Apps Script Web App URL ───────────────────
export const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL;
// ─────────────────────────────────────────────────────────────────────────────

export const STEPS = [
    { id: 1, label: "The Basics", emoji: "😊" },
    { id: 2, label: "About You",  emoji: "⭐" },
    { id: 3, label: "The Deal",   emoji: "  🤝" },
];

export const RESPONSIBILITIES = [
    { id: "r1", text: "I'm ready to show up 5 days a week (yes, even Mondays)" },
    { id: "r2", text: "I can ideate, shoot & edit video content — and make sure it actually gets posted" },
    { id: "r3", text: "I'll handle comments, monitor reach & boost posts — the whole social media circus 🎪" },
    { id: "r4", text: "I'm cool with engaging with customers at the store outlet — real humans, not just followers 😄" },
];

export const EMPTY_DATA = {
    name: "",
    phone: "",
    email: "",
    status: "",
    experience: "",
    whyJoin: "",
    pastWork: "",
    responsibilities: { r1: false, r2: false, r3: false, r4: false },
};