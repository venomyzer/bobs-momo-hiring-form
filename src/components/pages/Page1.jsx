import Label from "../ui/Label";
import Input from "../ui/Input";
import FieldError from "../ui/FieldError";

export default function Page1({ data, setData, errors }) {
    return (
        <div className="space-y-5">
            <div>
                <h2
                    className="text-2xl font-bold text-black mb-1"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                    Let's start with the basics
                </h2>
                <p className="text-black/50 text-sm">Don't worry, we won't spam you. Probably.</p>
            </div>

            {/* Full Name */}
            <div>
                <Label required>Full Name</Label>
                <Input
                    placeholder="Legal Name (no nicknames lol 😂)"
                    value={data.name}
                    onChange={e => setData({ ...data, name: e.target.value })}
                />
                <FieldError msg={errors.name} />
            </div>

            {/* Phone Number with fixed +91 prefix */}
            <div>
                <Label required>Phone Number</Label>
                <div className="flex bg-redb border border-black rounded-xl overflow-hidden
                transition-all duration-200">
          <span className="flex items-center px-3 text-redb font-semibold text-sm border-r border-black bg-yellowb/90 select-none">
            +91
          </span>
                    <input
                        type="tel"
                        placeholder="9XXXX XXXXX"
                        value={data.phone}
                        maxLength={10}
                        onChange={e => {
                            const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                            setData({ ...data, phone: val });
                        }}
                        className="flex-1 bg-transparent px-4 py-3 text-white placeholder-yellowb text-base focus:outline-none"
                    />
                    <span className={`flex items-center pr-3 text-xs font-medium ${data.phone.length === 10 ? "text-white" : "text-yellowb"}`}>
            {data.phone.length}/10
          </span>
                </div>
                <FieldError msg={errors.phone} />
            </div>

            {/* Email */}
            <div>
                <Label required>Email Address</Label>
                <Input
                    placeholder="you@example.com"
                    type="email"
                    value={data.email}
                    onChange={e => setData({ ...data, email: e.target.value })}
                />
                <FieldError msg={errors.email} />
            </div>
        </div>
    );
}