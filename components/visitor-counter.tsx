"use client";

import { useEffect, useState } from "react";

type VisitorCounterProps = {
  articleId: string;
  initialCount?: number;
};

export function VisitorCounter({ articleId, initialCount = 0 }: VisitorCounterProps) {
  const [count, setCount] = useState(initialCount);

  useEffect(() => {
    if (!articleId || typeof window === "undefined") return;

    const storageKey = `newscms-visitor-${articleId}`;
    const hasVisited = window.localStorage.getItem(storageKey) === "1";

    const loadCount = async () => {
      try {
        const response = await fetch(`/api/articles/views?articleId=${encodeURIComponent(articleId)}`);
        if (!response.ok) return;

        const data = await response.json();
        if (typeof data.count === "number") {
          setCount(data.count);
        }
      } catch {
        // ignore and keep UI responsive
      }
    };

    void loadCount();

    if (hasVisited) {
      return;
    }

    const visitorId = window.localStorage.getItem("newscms-device-id") || crypto.randomUUID();
    window.localStorage.setItem("newscms-device-id", visitorId);

    const registerView = async () => {
      try {
        const response = await fetch("/api/articles/views", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ articleId, visitorId }),
        });

        if (!response.ok) return;

        const data = await response.json();
        if (typeof data.count === "number") {
          setCount(data.count);
          window.localStorage.setItem(storageKey, "1");
        }
      } catch {
        // ignore and keep UI responsive
      }
    };

    void registerView();
  }, [articleId]);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-sm text-cyan-100 backdrop-blur">
      <span className="h-2.5 w-2.5 rounded-full bg-cyan-300" />
      <span>{count} visitor{count === 1 ? "" : "s"}</span>
    </div>
  );
}
