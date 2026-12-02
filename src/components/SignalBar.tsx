import React from "react";

const SINAIS = [
  "SaaS",
  "Software houses",
  "AWS",
  "Vercel",
  "Supabase",
];

export default function SignalBar() {
  return (
    <section className="signal-bar" aria-label="Para quem a LASTRO trabalha">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 signal-bar__inner">
        {SINAIS.map((sinal, i) => (
          <React.Fragment key={sinal}>
            {i > 0 && <span className="signal-bar__divider" />}
            <span className="signal-item">{sinal}</span>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
