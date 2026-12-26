"use client";

import * as React from "react";

const IV_BYTES = 12;
const TAG_BYTES = 16;

type Sealed = { iv: string; body: string; tag: string };

const toHex = (bytes: Uint8Array) =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(" ");

async function seal(text: string): Promise<Sealed> {
  const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, [
    "encrypt",
  ]);
  const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES));
  const output = new Uint8Array(
    await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(text)),
  );
  // Web Crypto appends the authentication tag to the ciphertext.
  return {
    iv: toHex(iv),
    body: toHex(output.subarray(0, -TAG_BYTES)),
    tag: toHex(output.subarray(-TAG_BYTES)),
  };
}

export function CipherDemo() {
  const [text, setText] = React.useState("make it safer");
  const [sealed, setSealed] = React.useState<Sealed | null>(null);
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    let stale = false;
    seal(text).then(
      (result) => {
        if (!stale) setSealed(result);
      },
      // Web Crypto is missing on plain HTTP origins.
      () => {
        if (!stale) setFailed(true);
      },
    );
    return () => {
      stale = true;
    };
  }, [text]);

  return (
    <div className="min-w-0 border border-panel">
      <div className="p-5 sm:p-6">
        <label htmlFor="cipher-input" className="text-sm text-muted">
          Type something to encrypt
        </label>
        <input
          id="cipher-input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={40}
          autoComplete="off"
          spellCheck={false}
          aria-describedby="cipher-note"
          className="mt-1 block h-12 w-full border-b border-border bg-transparent text-2xl font-medium tracking-tight caret-accent"
        />
      </div>
      <div className="min-h-62 bg-panel p-5 font-mono text-sm leading-6 text-panel-foreground sm:min-h-40 sm:p-6">
        {failed ? (
          <p>Encryption needs a secure (HTTPS) connection.</p>
        ) : (
          sealed && (
            <dl className="grid grid-cols-[3rem_1fr] gap-x-3 gap-y-2">
              <dt className="opacity-70">iv</dt>
              <dd className="opacity-70">{sealed.iv}</dd>
              <dt className="opacity-70">data</dt>
              <dd className="font-medium text-panel-accent">{sealed.body}</dd>
              <dt className="opacity-70">tag</dt>
              <dd className="opacity-70">{sealed.tag}</dd>
            </dl>
          )
        )}
      </div>
      <p id="cipher-note" className="px-5 py-4 text-sm leading-6 text-muted sm:px-6">
        Real AES-GCM, running in your browser with a throwaway key. Nothing you
        type is sent anywhere.
      </p>
    </div>
  );
}
