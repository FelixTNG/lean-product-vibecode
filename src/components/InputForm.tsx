import { useState } from "react";
import type { HelloInput } from "@/types";
import { parseNumber } from "@/utils/format";

type InputFormProps = {
  onSubmit: (input: HelloInput) => void;
};

export function InputForm({ onSubmit }: InputFormProps) {
  const [name, setName] = useState("");
  const [rawValue, setRawValue] = useState("2");
  const [error, setError] = useState("");

  return (
    <form
      id="hello-form"
      data-feature="hello-form"
      data-screen="Home"
      data-log="LOG-001"
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"
      onSubmit={(event) => {
        event.preventDefault();
        const value = parseNumber(rawValue);
        if (!name.trim()) {
          setError("Please enter a name.");
          return;
        }
        if (value === null) {
          setError("Please enter a valid number.");
          return;
        }
        setError("");
        onSubmit({ name: name.trim(), value });
      }}
    >
      <div>
        <label className="mb-1 block text-sm font-medium" htmlFor="hello-name">
          Name
        </label>
        <input
          id="hello-name"
          data-feature="hello-name"
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-slate-400 focus:ring-2"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Ada"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium" htmlFor="hello-value">
          Number
        </label>
        <input
          id="hello-value"
          data-feature="hello-value"
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-slate-400 focus:ring-2"
          value={rawValue}
          onChange={(event) => setRawValue(event.target.value)}
          inputMode="decimal"
        />
      </div>
      {error ? (
        <p className="text-sm text-red-700" data-feature="hello-form-error">
          {error}
        </p>
      ) : null}
      <button
        id="hello-submit"
        data-feature="hello-submit"
        type="submit"
        className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        Calculate
      </button>
    </form>
  );
}
