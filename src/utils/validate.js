export function validate(step, data) {
    const errs = {};

    if (step === 1) {
        if (!data.name.trim())
            errs.name = "We need to know who you are 😅";

        if (!data.phone.trim())
            errs.phone = "Drop your number — we promise not to ghost you";
        else if (data.phone.length !== 10)
            errs.phone = "Phone number must be exactly 10 digits";

        if (!data.email.trim())
            errs.email = "Email's required!";
        else if (!/\S+@\S+\.\S+/.test(data.email))
            errs.email = "Hmm, that doesn't look like a valid email";
    }

    if (step === 2) {
        if (!data.status)
            errs.status = "Pick one!";

        if (!data.experience)
            errs.experience = "Let us know your experience level";

        if (!data.whyJoin.trim())
            errs.whyJoin = "Come on, don't be shy 😄";

        if (data.pastWork.trim()) {
            try { new URL(data.pastWork.trim()); }
            catch { errs.pastWork = "That doesn't look like a valid link — try starting with https://"; }
        }
    }

    if (step === 3) {
        const allChecked = Object.values(data.responsibilities).every(Boolean);
        if (!allChecked)
            errs.responsibilities = "You need to accept all responsibilities to apply 🙏";
    }

    return errs;
}