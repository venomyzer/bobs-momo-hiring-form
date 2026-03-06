import { useState } from "react";
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { RESPONSIBILITIES } from "../../constants";
import FieldError from "../ui/FieldError";

export default function Page3({ data, setData, errors, onSubmit, isSubmitting }) {
    const [dialogOpen, setDialogOpen] = useState(false);

    const handleOpenDialog = () => {
        const allChecked = RESPONSIBILITIES.every(r => data.responsibilities[r.id]);
        if (!allChecked) {
            // Trigger validation error without confirming
            onSubmit(false);
            return;
        }
        setDialogOpen(true);
    };

    const handleConfirm = () => {
        setDialogOpen(false);
        onSubmit(true);
    };

    return (
        <div className="space-y-5">
            <div>
                <h2
                    className="text-2xl font-bold text-black mb-1"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                    Before you hit send 📋
                </h2>
                <p className="text-black/50 text-sm">Read these carefully. We mean it (mostly).</p>
            </div>

            {/* Responsibility Checkboxes */}
            <div className="space-y-3">
                {RESPONSIBILITIES.map(r => {
                    const checked = !!data.responsibilities[r.id];
                    return (
                        <button
                            key={r.id}
                            type="button"
                            onClick={() =>
                                setData({
                                    ...data,
                                    responsibilities: { ...data.responsibilities, [r.id]: !checked },
                                })
                            }
                            className={`w-full flex items-start gap-3 p-4 rounded-xl border text-left transition-all duration-200 ${
                                checked
                                    ? "bg-redb border-black"
                                    : "bg-redb border-yellowb hover:border-black"
                            }`}
                        >
                            {/* Custom checkbox */}
                            <div className={`mt-0.5 w-5 h-5 rounded-md flex-shrink-0 flex items-center justify-center border-2 
                                transition-all duration-200 ${
                                checked 
                                    ? "bg-lime-400 border-black" 
                                    : "border-yellowb"
                            }`}>
                                {checked && (
                                    <svg className="w-3 h-3 text-zinc-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                )}
                            </div>
                            <span className={`text-sm leading-relaxed ${checked 
                                ? "text-white" 
                                : "text-yellowb"}`}>
                            {r.text}
                            </span>
                        </button>
                    );
                })}
            </div>

            <FieldError msg={errors.responsibilities} />

            {/* Submit Button */}
            <button
                type="button"
                onClick={handleOpenDialog}
                disabled={isSubmitting}
                className="w-full bg-redb hover:text-yellowb disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl text-base
                transition-all duration-200 shadow-lg
                shadow-redb/20 active:scale-95"
            >
                {isSubmitting ? "Syncing 🔼 Please be patient ... " : "Submit Application 🚀"}
            </button>

            {/* Confirmation AlertDialog */}
            <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <AlertDialogContent className="bg-yellowb border border-black rounded-2xl w-[calc(100vw-32px)] max-w-md mx-auto">
                    <AlertDialogHeader>
                        <AlertDialogTitle
                            className="text-black text-xl"
                            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                        >
                            You sure about this? 👀
                        </AlertDialogTitle>
                        <AlertDialogDescription className="text-black/60">
                            Once you submit, we'll get your application and probably fight over who gets to read it first. No take-backs!
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="gap-2">
                        <AlertDialogCancel
                            onClick={() => setDialogOpen(false)}
                            className="bg-yellowb border-black text-black hover:bg-redb hover:text-white rounded-xl"
                        >
                            Wait, let me re-read
                        </AlertDialogCancel>
                        <button
                            type="button"
                            onClick={handleConfirm}
                            className="flex-1 bg-redb hover:text-yellowb text-white font-bold py-2.5 px-4 rounded-xl text-sm
                             transition-all duration-200"
                        >
                            Yes, send it! 🚀
                        </button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}