export default function Textarea({ ...props }) {
    return (
        <textarea
            {...props}
            rows={4}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-500 text-base focus:outline-none focus:ring-2 focus:ring-yellowb focus:border-transparent transition-all duration-200 resize-none"
        />
    );
}