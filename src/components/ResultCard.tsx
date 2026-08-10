import type { HelloInput, HelloResult } from "@/types";
import { formatNumber } from "@/utils/format";
import { sendWebhook } from "@/services/webhook";
import { useState } from "react";

type ResultCardProps = {
  input: HelloInput;
  result: HelloResult;
};

export function ResultCard({ input, result }: ResultCardProps) {
  const [message, setMessage] = useState("");

  return (
    <section
      id="hello-result"
      data-feature="hello-result"
      data-screen="Home"
      data-log="LOG-001"
      className="rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-medium uppercase tracking-wide text-slate-500">
        Result
      </h2>
      <p className="mt-2 text-lg font-semibold text-slate-900">{result.greeting}</p>
      <p className="mt-1 text-slate-700">
        Double of {formatNumber(input.value)} is {formatNumber(result.doubled)}.
      </p>
      <button
        id="hello-send"
        data-feature="hello-send"
        type="button"
        className="mt-4 rounded-md border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50"
        onClick={() => {
          void sendWebhook({ input, result }).then((outcome) => {
            if (outcome.skipped) {
              setMessage("No webhook configured. Add VITE_WEBHOOK_URL in .env if you need one.");
              return;
            }
            setMessage(outcome.ok ? "Sent." : outcome.error ?? "Could not send.");
          });
        }}
      >
        Send out
      </button>
      {message ? (
        <p className="mt-2 text-sm text-slate-600" data-feature="hello-send-status">
          {message}
        </p>
      ) : null}
    </section>
  );
}
