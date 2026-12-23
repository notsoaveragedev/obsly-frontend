"use client";

import { useState } from "react";
import type { z } from "zod";

type Errors<Values> = Partial<Record<keyof Values, string>>;

// first message for every field that failed
function firstErrors<Values>(error: z.ZodError): Errors<Values> {
  const errors: Record<string, string> = {};
  for (const { path, message } of error.issues) errors[String(path[0])] ??= message;
  return errors as Errors<Values>;
}

// values, errors and submit for one form; an error clears as soon as its field changes
export function useAuthForm<Values extends Record<string, string | boolean>>(
  schema: z.ZodType,
  initial: Values,
  onValid: (values: Values) => void,
) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Errors<Values>>({});
  const [busy, setBusy] = useState(false);

  const setValue = <Name extends keyof Values>(name: Name, value: Values[Name]) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const textField = (name: keyof Values & string) => ({
    name,
    value: values[name] as string,
    error: errors[name],
    onChange: (e: { target: { value: string } }) => setValue(name, e.target.value as Values[typeof name]),
  });

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = schema.safeParse(values);
    if (!result.success) {
      const found = firstErrors<Values>(result.error);
      setErrors(found);
      const inputs = Array.from(e.currentTarget.elements) as HTMLInputElement[];
      inputs.find((input) => input.name in found)?.focus();
      return;
    }
    setBusy(true);
    onValid(values);
  };

  return { values, errors, busy, setValue, textField, submit };
}
