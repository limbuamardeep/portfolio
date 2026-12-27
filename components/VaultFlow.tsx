import { ArrowDown } from "lucide-react";
import { DecryptText } from "@/components/DecryptText";
import { cn } from "@/lib/utils";

// AES-GCM output for the sample password, made with a throwaway key.
const PLAINTEXT = { label: "Plaintext", text: "blue-kettle-42", encrypted: false };
const CIPHERTEXT = {
  label: "Encrypted",
  text: "a7 ca ac 21 14 2c 18 cf d1 46 e1 2a b4 cd",
  encrypted: true,
};

const steps = [
  {
    title: "Browser to API",
    description:
      "The frontend submits vault fields, including the password, in a JSON request to the Flask API. Transport protection depends on the deployed HTTPS configuration.",
    value: PLAINTEXT,
  },
  {
    title: "API encrypts the submitted password",
    description:
      "The API receives the password as plaintext, then encrypts it with AES-GCM using the user's cached data key.",
    value: PLAINTEXT,
    change: { label: "AES-GCM encrypt", result: CIPHERTEXT },
  },
  {
    title: "Database stores ciphertext",
    description:
      "The encrypted password and entry metadata are stored by the backend. The data key is wrapped with a password-derived key and with a recovery key.",
    value: CIPHERTEXT,
  },
  {
    title: "Reveal returns plaintext",
    description:
      "An authenticated reveal request is decrypted by the API and the plaintext password is returned to the browser.",
    value: CIPHERTEXT,
    change: { label: "AES-GCM decrypt", result: PLAINTEXT },
  },
];

function Value({ value, animate = false }: { value: typeof PLAINTEXT; animate?: boolean }) {
  return (
    <p className="grid gap-x-4 sm:grid-cols-[6rem_1fr]">
      <span className="opacity-70">{value.label}</span>
      <span className={cn("font-medium", value.encrypted && "text-panel-accent")}>
        {animate ? <DecryptText text={value.text} /> : value.text}
      </span>
    </p>
  );
}

export function VaultFlow() {
  return (
    <>
      <ol>
        {steps.map((step, index) => {
          // The line runs from the first marker to the last, not past them.
          const line = cn(
            "absolute left-1/2 w-0.5 -translate-x-1/2",
            index === 0 ? "top-3" : "top-0",
            index === steps.length - 1 ? "h-3" : "bottom-0",
          );
          const encrypted = (step.change?.result ?? step.value).encrypted;
          return (
            <li key={step.title} className="grid grid-cols-[1rem_1fr] gap-x-5 sm:gap-x-8">
              <div aria-hidden="true" className="relative">
                <span className={cn(line, "bg-border")} />
                <span className="timeline-draw absolute inset-0">
                  <span className={cn(line, "bg-accent")} />
                </span>
                <span
                  className={cn(
                    "timeline-node absolute top-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 border-2 border-accent",
                    encrypted ? "bg-accent" : "bg-background",
                  )}
                />
              </div>
              <div className={cn("min-w-0", index < steps.length - 1 && "pb-10")}>
                <h3 className="font-medium">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{step.description}</p>
                <div className="mt-4 bg-panel p-4 font-mono text-sm leading-6 text-panel-foreground sm:px-5">
                  <Value value={step.value} />
                  {step.change && (
                    <>
                      <p className="my-2 flex items-center gap-2 opacity-70">
                        <ArrowDown className="size-4" aria-hidden="true" />
                        {step.change.label}
                      </p>
                      <Value value={step.change.result} animate />
                    </>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 text-sm leading-6 text-muted">
        Sample password. The IV and authentication tag are left out for space.
      </p>
    </>
  );
}
