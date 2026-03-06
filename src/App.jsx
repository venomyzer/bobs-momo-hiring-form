import { useState } from "react";
import { APPS_SCRIPT_URL, STEPS, EMPTY_DATA } from "./constants";
import { validate } from "./utils/validate";
import ProgressBar from "./components/ProgressBar";
import SuccessScreen from "./components/SuccessScreen";
import Page1 from "./components/pages/Page1";
import Page2 from "./components/pages/Page2";
import Page3 from "./components/pages/Page3";

import logo from "./assets/logo.png";

export default function App() {
    const [step,         setStep]         = useState(1);
    const [data,         setData]         = useState(EMPTY_DATA);
    const [errors,            setErrors]       = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted,    setSubmitted]    = useState(false);

    // ── Navigation ──────────────────────────────────────────────────────────────

    const goNext = () => {
        const errs = validate(step, data);
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setErrors({});
        setStep(s => s + 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const goBack = () => {
        setErrors({});
        setStep(s => s - 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // ── Submission ──────────────────────────────────────────────────────────────
    // confirmed=false  → called by Page3 to trigger validation errors only
    // confirmed=true   → called after user clicks "Yes, send it!" in the dialog

    const handleSubmit = async (confirmed = false) => {
        const errs = validate(3, data);
        if (Object.keys(errs).length) { setErrors(errs); return; }
        if (!confirmed) return;

        setIsSubmitting(true);
        try {
            const payload = {
                name:            data.name,
                phone:           "+91" + data.phone,
                email:           data.email,
                status:          data.status,
                experience:      data.experience,
                whyJoin:         data.whyJoin,
                pastWork:        data.pastWork || "N/A",
                responsibility1: data.responsibilities.r1 ? "Yes" : "No",
                responsibility2: data.responsibilities.r2 ? "Yes" : "No",
                responsibility3: data.responsibilities.r3 ? "Yes" : "No",
                responsibility4: data.responsibilities.r4 ? "Yes" : "No",
                submittedAt:     new Date().toISOString(),
            };

            await fetch(APPS_SCRIPT_URL, {
                method:  "POST",
                mode:    "no-cors",
                headers: { "Content-Type": "application/json" },
                body:    JSON.stringify(payload),
            });
        } catch (err) {
            console.error("Submission error:", err);
        } finally {
            setIsSubmitting(false);
            setSubmitted(true); // Always show success — even if fetch fails (no-cors)
        }
    };

    // ── Render ──────────────────────────────────────────────────────────────────

    return (
        <>
            {/* Google Fonts */}
            <link
                href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap"
                rel="stylesheet"
            />

            <div
                className="min-h-screen bg-redb flex flex-col"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
                {/* Ambient glow */}
                <div className="fixed top-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-yellowb/8 rounded-full blur-3xl pointer-events-none" />

                <div className="flex-1 flex flex-col max-w-md mx-auto w-full px-5 py-8">

                    {/* Header */}
                    <div className="mb-8 text-center">
                        <div className="flex gap-3 mb-4 justify-center items-center align-middle">
                            <div>
                                <img src={logo} alt="Logo" className="w-12 object-contain" />
                            </div>
                            <div className="flex items-center gap-2 bg-yellowb border border-none rounded-full px-4 py-1.5 animate-pulse-fast">
                                <span className="text-black text-xs font-semibold tracking-widest uppercase  animate-pulse-fast">
                                    Now Hiring 🚨
                                </span>
                            </div>
                        </div>
                        <h1
                            className="text-3xl font-extrabold text-y   ellowb leading-tight"
                            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                        >
                            Social Media Manager
                        </h1>
                        <p className="text-white text-sm mt-1">Apply below — it only takes 2 minutes 🍔</p>
                    </div>

                    {/* Form Card */}
                    <div className="bg-yellowb border border-black rounded-2xl p-6 backdrop-blur-sm flex-1">
                        {submitted ? (
                            <SuccessScreen />
                        ) : (
                            <>
                                <ProgressBar current={step} />

                                {step === 1 && <Page1 data={data} setData={setData} errors={errors} />}
                                {step === 2 && <Page2 data={data} setData={setData} errors={errors} />}
                                {step === 3 && (
                                    <Page3
                                        data={data}
                                        setData={setData}
                                        errors={errors}
                                        onSubmit={handleSubmit}
                                        isSubmitting={isSubmitting}
                                    />
                                )}

                                {/* Navigation Buttons */}
                                <div className="flex gap-3 mt-8">
                                    {step > 1 && (
                                        <button
                                            type="button"
                                            onClick={goBack}
                                            className="flex-1 py-3.5 rounded-xl border border-black text-black font-semibold hover:bg-redb hover:text-white
                                            transition-all duration-200 text-sm"
                                        >
                                            ← Back
                                        </button>
                                    )}
                                    {step < 3 && (
                                        <button
                                            type="button"
                                            onClick={goNext}
                                            className="flex-1 bg-redb hover:text-yellowb text-white font-bold py-3.5 rounded-xl text-sm
                                            transition-all duration-200
                                            shadow-lg shadow-red/20 active:scale-95"
                                        >
                                            Continue →
                                        </button>
                                    )}
                                </div>

                                {/* Step Counter */}
                                <p className="text-center text-black/50 text-xs mt-4">
                                    Step {step} of {STEPS.length}
                                </p>
                            </>
                        )}
                    </div>

                </div>
            </div>
        </>
    );
}