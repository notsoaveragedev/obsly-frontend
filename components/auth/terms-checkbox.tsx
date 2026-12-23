type TermsCheckboxProps = { checked: boolean; onChange: (checked: boolean) => void; error?: string };

export function TermsCheckbox({ checked, onChange, error }: TermsCheckboxProps) {
  return (
    <div>
      <label className="-my-2 flex cursor-pointer items-start gap-2.5 py-2 text-sm text-muted-foreground">
        <input
          type="checkbox"
          name="agree"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "agree-error" : undefined}
          className="ring-focus mt-0.5 size-4 shrink-0 cursor-pointer rounded accent-primary"
        />
        I agree to the Terms of Service and Privacy Policy.
      </label>
      {error && (
        <p id="agree-error" role="alert" className="mt-2.5 text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
