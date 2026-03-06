import lumaFace from "../assets/lumaFace.png";

export default function SuccessScreen() {
    return (
        <div className="flex flex-col items-center justify-center text-center py-8 space-y-4">
            <div className="text-6xl animate-bounce"><img src={lumaFace} alt="Success" className="w-40 h-40 object-contain"/></div>
            <h2
                className="text-2xl font-bold text-black"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
                You're in the queue!
            </h2>
            <p className="text-black/70 text-sm leading-relaxed max-w-xs">
                We've received your application and we're already excited. We'll reach out soon — go grab a snack in the meantime. 🍟
            </p>
            <div className="mt-4 px-5 py-2.5 bg-yellowb/10 border border-yellowb/30 rounded-xl">
                <p className="text-yellowb text-xs font-semibold">Application submitted successfully ✓</p>
            </div>
        </div>
    );
}