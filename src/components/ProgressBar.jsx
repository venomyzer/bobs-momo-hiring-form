import { STEPS } from "../constants";

export default function ProgressBar({ current }) {
    return (
        <div className="flex items-start w-full mb-8">
            {STEPS.map((step, idx) => {
                const isCompleted = current > step.id;
                const isActive    = current === step.id;

                return (
                    <div key={step.id} className="flex items-start flex-1">

                        {/* Connector before (except first) */}
                        {idx > 0 && (
                            <div className={`flex-1 h-px mt-4 transition-all duration-500 ${isCompleted 
                                ? "bg-redb" 
                                : "bg-redb/30"}`} />
                        )}

                        {/* Step node */}
                        <div className="flex flex-col items-center gap-1 w-12 flex-shrink-0">
                            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                                isCompleted
                                    ? "bg-redb text-yellowb"
                                    : isActive
                                        ? "bg-redb/20 border-2 border-redb text-redb"
                                        : "bg-zinc-800/20 border border-redb text-redb"
                            }`}>
                                {isCompleted ? "✓" : step.emoji}
                            </div>
                            <span className={`text-xs font-medium text-center transition-colors duration-300 ${
                                isActive ? "text-redb" : isCompleted 
                                    ? "text-black" 
                                    : "text-zinc-800"
                            }`}>
                            {step.label}
                            </span>
                        </div>

                        {/* Connector after (except last) */}
                        {idx < STEPS.length - 1 && (
                            <div className={`flex-1 h-px mt-4 transition-all duration-500 ${current > step.id 
                                ? "bg-redb" 
                                : "bg-redb/30"}`} />
                        )}

                    </div>
                );
            })}
        </div>
    );
}