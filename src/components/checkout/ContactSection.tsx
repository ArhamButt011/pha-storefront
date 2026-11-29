import { User, Mail, Phone } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { IconInput } from "@/components/ui/icon-input";
import { CheckoutPanel } from "@/components/checkout/CheckoutPanel";
import { CheckoutField } from "@/components/checkout/CheckoutField";
import { checkoutFieldId, type ShippingErrors } from "@/utils/checkoutValidation";

interface ContactSectionProps {
  fullName: string;
  email: string;
  phone: string;
  marketingOptIn: boolean;
  onChange: (patch: { fullName?: string; email?: string; phone?: string; marketingOptIn?: boolean }) => void;
  errors?: ShippingErrors;
}

const NAME_ID = checkoutFieldId("fullName");
const EMAIL_ID = checkoutFieldId("email");
const PHONE_ID = checkoutFieldId("phone");

export function ContactSection({ fullName, email, phone, marketingOptIn, onChange, errors = {} }: ContactSectionProps) {
  return (
    <CheckoutPanel icon={User} title="Contact Details">
      <div className="space-y-5">
        <CheckoutField label="Full Name" htmlFor={NAME_ID} error={errors.fullName}>
          <IconInput
            id={NAME_ID}
            autoComplete="name"
            aria-invalid={!!errors.fullName || undefined}
            aria-describedby={errors.fullName ? `${NAME_ID}-error` : undefined}
            icon={User}
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => onChange({ fullName: e.target.value })}
          />
        </CheckoutField>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <CheckoutField label="Email Address" htmlFor={EMAIL_ID} error={errors.email}>
            <IconInput
              id={EMAIL_ID}
              autoComplete="email"
              aria-invalid={!!errors.email || undefined}
              aria-describedby={errors.email ? `${EMAIL_ID}-error` : undefined}
              icon={Mail}
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => onChange({ email: e.target.value })}
            />
          </CheckoutField>
          <CheckoutField label="Phone Number" htmlFor={PHONE_ID} error={errors.phone}>
            <IconInput
              id={PHONE_ID}
              autoComplete="tel"
              aria-invalid={!!errors.phone || undefined}
              aria-describedby={errors.phone ? `${PHONE_ID}-error` : undefined}
              icon={Phone}
              type="tel"
              placeholder="+61 400 000 000"
              value={phone}
              onChange={(e) => onChange({ phone: e.target.value })}
            />
          </CheckoutField>
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 text-sm text-fg-muted">
          <Checkbox
            checked={marketingOptIn}
            onChange={(e) => onChange({ marketingOptIn: e.target.checked })}
            className="mt-0.5"
          />
          <span>Email me offers and news. You can unsubscribe at any time.</span>
        </label>
      </div>
    </CheckoutPanel>
  );
}
