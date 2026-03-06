export default function Input({ ...props }) {
    return (
        <input
            {...props}
            className="w-full
            bg-redb border border-black
            rounded-xl px-4 py-3
            text-white placeholder-yellowb
            text-base
            focus:outline-none focus:ring-2 focus:ring-black focus:border-redb
            transition-all duration-200"
        />
    );
}