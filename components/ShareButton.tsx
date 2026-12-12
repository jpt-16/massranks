"use client";

import { useState } from "react";

export function ShareButton({ title }: { title: string }) {
  const [msg, setMsg] = useState("");

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setMsg("Link copied");
      setTimeout(() => setMsg(""), 2200);
    } catch {
      /* user cancelled the share sheet */
    }
  }

  return (
    <span className="share">
      <button type="button" className="btn btn--ghost" onClick={share}>
        Share list
      </button>
      <span role="status" className="share__msg">{msg}</span>
    </span>
  );
}
