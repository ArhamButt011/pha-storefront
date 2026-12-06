import * as React from "react";
import ReactSelect from "react-select";
import { cn } from "@/utils/cn";
import { SELECT_MENU_PORTAL_PROPS } from "@/components/ui/select-shared";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  options: SelectOption[];
  className?: string;
  /** Max height (px) of the dropdown menu before it scrolls. */
  maxMenuHeight?: number;
  /** Typing filters options; turn off for short fixed lists like sort order. */
  isSearchable?: boolean;
  /** Per-field "x" to clear; off by default so e.g. sort never goes empty. */
  isClearable?: boolean;
  /** "ink" renders a tall dark field for dark bands such as the home finder. */
  tone?: "light" | "ink";
  // Id for the inner input, so a <label htmlFor> or error link can target it.
  inputId?: string;
  // Red error state, mirroring aria-invalid on <Input>.
  invalid?: boolean;
}

// react-select's `classNames` (v5.7+) lets Tailwind theme it, not `styles`.
export const Select = React.memo(function Select({
  value,
  onValueChange,
  placeholder = "Select...",
  disabled,
  options = [],
  className,
  maxMenuHeight = 240, // ~15rem, matches previous dropdown cap
  isSearchable = true,
  isClearable = false,
  tone = "light",
  inputId,
  invalid = false,
}: SelectProps) {
  const instanceId = React.useId();
  const ink = tone === "ink";
  const selected = React.useMemo(
    () => options.find((o) => o.value === value) ?? null,
    [options, value],
  );

  return (
    <ReactSelect<SelectOption, false>
      // SSR-stable id; react-select's own counter differs server vs client.
      instanceId={instanceId}
      inputId={inputId}
      aria-invalid={invalid || undefined}
      value={selected}
      onChange={(opt) => onValueChange?.(opt ? opt.value : "")}
      options={options}
      placeholder={placeholder}
      isDisabled={disabled}
      isSearchable={isSearchable}
      isClearable={isClearable}
      unstyled
      menuPlacement="auto" // handles the flip-up/flip-down correctly
      {...SELECT_MENU_PORTAL_PROPS}
      maxMenuHeight={maxMenuHeight} // built-in scroll, no custom scroll logic needed
      classNamePrefix="rs"
      className={className}
      classNames={{
        control: (state) =>
          cn(
            // 16px on phones: iOS zooms the page into any smaller focused field.
            "flex w-full items-center rounded-md border px-3 py-2 text-base transition sm:text-sm",
            ink ? "h-16 border-ink-border bg-ink-3 px-5 text-base text-ink-fg" : "border-border bg-bg text-fg",
            state.isFocused && "border-accent/60 ring-2 ring-accent/20",
            invalid && "border-danger ring-2 ring-danger/20",
            state.isDisabled && "cursor-not-allowed opacity-50",
          ),
        placeholder: () => (ink ? "text-ink-muted" : "text-fg-muted"),
        singleValue: () => (ink ? "text-ink-fg" : "text-fg"),
        input: () => (ink ? "text-ink-fg" : "text-fg"),
        indicatorSeparator: () => "hidden",
        dropdownIndicator: () => (ink ? "text-ink-fg" : "text-fg-muted"),
        clearIndicator: () => "text-fg-muted transition-colors hover:text-danger cursor-pointer",
        menu: () =>
          "overflow-hidden rounded-md border border-border bg-bg shadow-lg",
        menuList: () => "p-1",
        option: (state) =>
          cn(
            "cursor-pointer select-none rounded-md px-3 py-2 text-sm",
            state.isSelected && "font-semibold text-fg bg-accent/10",
            !state.isSelected && state.isFocused && "bg-accent/15 text-fg",
            !state.isSelected && !state.isFocused && "text-fg",
          ),
        noOptionsMessage: () => "px-3 py-2 text-sm text-fg-muted",
      }}
    />
  );
});