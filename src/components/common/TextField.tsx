import { useId } from "react";
import { FormLabel } from "@/components/ui/form-label";
import { Input, type InputProps } from "@/components/ui/input";

interface TextFieldProps extends Omit<InputProps, "value" | "onChange" | "id"> {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

/** A labelled Input. */
export function TextField({ label, value, onChange, required, ...props }: TextFieldProps) {
  const id = useId();
  return (
    <div className="space-y-2">
      <FormLabel htmlFor={id} required={required}>
        {label}
      </FormLabel>
      <Input id={id} value={value} onChange={(e) => onChange(e.target.value)} required={required} {...props} />
    </div>
  );
}
