import { useEffect, useState } from "react";
import { getHealth } from "@/services/api";

type Status = "checking" | "ready" | "off";

export function BackendStatus() {
  const [status, setStatus] = useState<Status>("checking");

  useEffect(() => {
    let active = true;
    void getHealth().then((health) => {
      if (!active) {
        return;
      }
      setStatus(health?.ok ? "ready" : "off");
    });
    return () => {
      active = false;
    };
  }, []);

  const label =
    status === "checking"
      ? "Checking data storage..."
      : status === "ready"
        ? "Data storage is on. You can persist records."
        : "Data storage is off. This screen still works without a backend.";

  return (
    <p
      id="backend-status"
      data-feature="backend-status"
      data-screen="Home"
      data-log="LOG-002"
      className={`rounded-md px-3 py-2 text-sm ${
        status === "ready"
          ? "bg-emerald-50 text-emerald-800"
          : "bg-slate-100 text-slate-700"
      }`}
    >
      {label}
    </p>
  );
}
