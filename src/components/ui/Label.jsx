export default function Label({ children, required }) {
    return (
        <label className="block text-sm font-semibold text-black/70 mb-1.5 tracking-wide">
            {children}
            {required && <span className="text-redb ml-1">*</span>}
        </label>
    );
}