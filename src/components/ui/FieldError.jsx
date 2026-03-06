export default function FieldError({ msg }) {
    if (!msg) return null;
    return <p className="text-redb text-xs mt-1.5 ml-1">{msg}</p>;
}