"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

/** Maroon curtain that lifts off each new page. Skipped on first load and in admin. */
export function PageCurtain() {
  const path = usePathname();
  const [state, setState] = useState({ path, count: 0 });
  if (state.path !== path) setState({ path, count: state.count + 1 });

  if (state.count === 0 || path.startsWith("/admin")) return null;

  return (
    <div key={state.count} aria-hidden="true" className="curtain">
      <svg viewBox="0 0 100 90" fill="none" stroke="#D7B7A0" strokeWidth="1">
        <path d="M50 4 96 84H4Z" />
        <path d="M50 30 74 72H26Z" />
      </svg>
    </div>
  );
}
