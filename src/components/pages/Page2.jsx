import Label from "../ui/Label";
import Input from "../ui/Input";
import FieldError from "../ui/FieldError";

const EXPERIENCE_OPTIONS = ["0–1 yrs", "1–2 yrs", "2–4 yrs", "4+ yrs"];
const MAX_WHY_JOIN = 300;

export default function Page2({ data, setData, errors }) {
    return (
        <div className="space-y-5">
            <div>
                <h2
                    className="text-2xl font-bold text-black mb-1"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                    Tell us about yourself 🎬
                </h2>
                <p className="text-black/50 text-sm">No pressure. Just spill the tea.</p>
            </div>

            {/* Current Status Toggle */}
            <div>
                <Label required>Current Status</Label>
                <div className="flex bg-redb border border-black rounded-xl p-1 gap-1">
                    {["Working", "Student"].map(opt => (
                        <button
                            key={opt}
                            type="button"
                            onClick={() => setData({ ...data, status: opt })}
                            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                                data.status === opt
                                    ? "bg-yellowb text-black shadow"
                                    : "text-yellowb hover:text-white"
                            }`}
                        >
                            {opt === "Working" ? "💼 Employed" : "🎓 Student"}
                        </button>
                    ))}
                </div>
                <FieldError msg={errors.status} />
            </div>

            {/* Years of Experience */}
            <div>
                <Label required>Years of Experience</Label>
                <div className="flex gap-2 flex-wrap">
                    {EXPERIENCE_OPTIONS.map(opt => (
                        <button
                            key={opt}
                            type="button"
                            onClick={() => setData({ ...data, experience: opt })}
                            className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                                data.experience === opt
                                    ? "bg-redb text-yellowb border-black shadow"
                                    : "bg-yellowb border-black/50 text-black hover:border-black hover:text-redb"
                            }`}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
                <FieldError msg={errors.experience} />
            </div>

            {/* Why Join — with character counter */}
            <div>
                <Label required>Why do you want to join us?</Label>
                <textarea
                    placeholder="Tell us why you're the one. (Bonus points if you mention Momos 🥟)"
                    value={data.whyJoin}
                    maxLength={MAX_WHY_JOIN}
                    onChange={e => setData({ ...data, whyJoin: e.target.value })}
                    rows={4}
                    className="w-full bg-redb border border-black rounded-xl px-4 py-3 text-white placeholder-yellowb text-base
                    focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200 resize-none"
                />
                <div className="flex justify-between items-center mt-1">
                    <FieldError msg={errors.whyJoin} />
                    <span className={`text-xs ml-auto ${data.whyJoin.length >= MAX_WHY_JOIN - 20 ? "text-yellowb" : "text-zinc-600"}`}>
            {data.whyJoin.length}/{MAX_WHY_JOIN}
          </span>
                </div>
            </div>

            {/* Past Work Link — optional, validated as URL if filled */}
            <div>
                <Label>Past Work Link (Instagram, Pinterest, Behance, etc. if any)  </Label>
                <Input
                    placeholder="https://instagram.com/yourhandle"
                    value={data.pastWork}
                    onChange={e => setData({ ...data, pastWork: e.target.value })}
                />
                <FieldError msg={errors.pastWork} />
                <p className="text-black/50 text-xs mt-1.5 ml-1">Optional, but we'd love to snoop 👀</p>
            </div>
        </div>
    );
}