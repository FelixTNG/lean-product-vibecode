import { useState } from "react";
import { BackendStatus } from "@/components/BackendStatus";
import { Header } from "@/components/Header";
import { InputForm } from "@/components/InputForm";
import { ResultCard } from "@/components/ResultCard";
import type { HelloInput, HelloResult } from "@/types";

function computeResult(input: HelloInput): HelloResult {
  return {
    greeting: `Hello, ${input.name}.`,
    doubled: input.value * 2,
  };
}

export default function App() {
  const [input, setInput] = useState<HelloInput | null>(null);
  const result = input ? computeResult(input) : null;

  return (
    <div className="min-h-screen" data-feature="home-screen" data-screen="Home" data-log="LOG-001">
      <Header />
      <main className="mx-auto max-w-3xl space-y-4 px-4 py-6">
        <BackendStatus />
        <InputForm onSubmit={setInput} />
        {input && result ? <ResultCard input={input} result={result} /> : null}
      </main>
    </div>
  );
}
