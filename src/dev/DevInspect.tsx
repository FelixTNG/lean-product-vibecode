import { useEffect, useMemo, useState } from "react";

type InspectTarget = {
  screen: string;
  feature: string;
  id: string;
  log: string;
};

function readTarget(element: Element): InspectTarget | null {
  const host = element.closest("[data-feature]") ?? element;
  const feature = host.getAttribute("data-feature");
  if (!feature) {
    return null;
  }
  return {
    screen: host.getAttribute("data-screen") ?? document.title,
    feature,
    id: host.id || host.getAttribute("id") || "(none)",
    log: host.getAttribute("data-log") ?? "(none)",
  };
}

function buildPrompt(target: InspectTarget): string {
  return [
    "Screen: " + target.screen,
    "data-feature: " + target.feature,
    "id: " + target.id,
    "LOG: " + target.log,
    "Wrong now: [fill in]",
    "Want instead: [fill in]",
  ].join("\n");
}

function inspectFromUrl(): boolean {
  return new URLSearchParams(window.location.search).get("inspect") === "1";
}

export function DevInspect() {
  const [enabled, setEnabled] = useState(inspectFromUrl);
  const [copied, setCopied] = useState(false);
  const [lastTarget, setLastTarget] = useState<InspectTarget | null>(null);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      if (target.closest("[data-feature='dev-inspect']")) {
        return;
      }
      const found = readTarget(target);
      if (!found) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      const prompt = buildPrompt(found);
      void navigator.clipboard.writeText(prompt).then(() => {
        setLastTarget(found);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 8000);
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [enabled]);

  const hint = useMemo(() => {
    if (!enabled) {
      return "Turn on to click any button/form and copy a ready-made AI prompt.";
    }
    if (copied && lastTarget) {
      return `Copied prompt for ${lastTarget.feature}. Paste it into your AI chat.`;
    }
    return "Click the element you want to change. The prompt is copied automatically.";
  }, [copied, enabled, lastTarget]);

  return (
    <div
      data-feature="dev-inspect"
      data-screen="Home"
      data-log="LOG-001"
      className="fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border border-slate-200 bg-white p-3 text-sm shadow-sm"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-medium text-slate-900">Point to what to change</p>
        <button
          type="button"
          id="inspect-toggle"
          data-feature="inspect-toggle"
          className={`rounded px-2 py-1 text-xs font-medium ${
            enabled
              ? "bg-slate-900 text-white"
              : "bg-slate-100 text-slate-800 hover:bg-slate-200"
          }`}
          onClick={() => setEnabled((value) => !value)}
        >
          {enabled ? "On" : "Off"}
        </button>
      </div>
      <p className="mt-1 text-slate-600">{hint}</p>
      <p className="mt-1 text-xs text-slate-500">
        Dev only. Or open <code>?inspect=1</code>
      </p>
    </div>
  );
}
