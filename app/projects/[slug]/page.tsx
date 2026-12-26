import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { projects } from "@/data/projects";

const secureVault = projects.find((project) => project.slug === "secure-vault");

const limitations = [
  "The reviewed login and recovery routes do not implement rate limiting, leaving repeated password guesses unthrottled.",
  "The authentication routes do not implement multi-factor authentication. The backend password check enforces a minimum length of eight characters.",
  "Password change updates the current token's cached key, while password recovery does not clear the session key cache. Other active sessions are not revoked and can continue refreshing.",
  "Password recovery reuses the stored recovery-wrapped data key; the recovery key is not rotated after use.",
  "Signup returns HTTP 409 with an 'Email already registered' message for an existing address, distinguishing it from successful signup.",
  "The frontend stores the access token in sessionStorage, where an XSS vulnerability could expose it.",
];

function CaseSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t *:min-w-0 border-border py-12 md:grid-cols-[1fr_2.5fr] md:gap-12 md:py-16">
      <h2 className="self-start text-xl font-semibold tracking-tight text-balance md:sticky md:top-24">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function SecureVaultCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug !== "secure-vault" || !secureVault) notFound();

  return (
    <article className="page-width rise-in py-10 md:py-16">
      <Link
        href="/projects"
        className="text-link"
      >
        <ArrowLeft aria-hidden="true" />
        All projects
      </Link>

      <header className="grid items-center gap-10 pb-14 pt-8 md:pb-20 lg:grid-cols-2">
        <div>
          <p className="text-muted">Application security case study</p>
          <h1 className="page-title mt-4">
            secure-vault
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted md:text-xl">
            A password manager with a Next.js frontend and Flask API, built around
            per-user data keys, encrypted vault entries, and a random forest model
            that screens URLs for phishing.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={secureVault.repository}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              View repository <ArrowUpRight aria-hidden="true" />
            </a>
            {secureVault.liveUrl && (
              <a
                href={secureVault.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Visit live project <ArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <ProjectArtwork kind={secureVault.preview} preload />
      </header>

      <CaseSection title="Overview">
        <div className="max-w-3xl space-y-5 leading-7 text-muted">
          <p>
            Secure Vault separates its Next.js user interface from a Flask API.
            Authenticated users can manage vault entries, and submitted URLs are
            screened by the API before an entry is saved.
          </p>
          <p>
            The application uses a per-user data key. On login, the API derives
            a key-encryption key from the master password with Scrypt, unwraps
            the data key, and places it in a short-lived, process-local cache
            associated with the JWT session.
          </p>
          <p>
            In the current version, vault passwords use AES-GCM, authentication
            uses JWTs, and URL screening combines phishing checks with a trusted
            domain list.
          </p>
        </div>
      </CaseSection>

      <CaseSection title="Architecture &amp; data flow">
        <div className="max-w-3xl">
          <ol className="divide-y divide-border border-y border-border">
            <li className="grid gap-2 py-5 sm:grid-cols-[3rem_1fr] sm:gap-5">
              <span className="font-mono text-xs text-muted">01</span>
              <div>
                <h3 className="font-medium">Browser to API</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  The frontend submits vault fields, including the password,
                  in a JSON request to the Flask API. Transport protection
                  depends on the deployed HTTPS configuration.
                </p>
              </div>
            </li>
            <li className="grid gap-2 py-5 sm:grid-cols-[3rem_1fr] sm:gap-5">
              <span className="font-mono text-xs text-muted">02</span>
              <div>
                <h3 className="font-medium">API encrypts the submitted password</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  The API receives the password as plaintext, then encrypts it
                  with AES-GCM using the user&apos;s cached data key.
                </p>
              </div>
            </li>
            <li className="grid gap-2 py-5 sm:grid-cols-[3rem_1fr] sm:gap-5">
              <span className="font-mono text-xs text-muted">03</span>
              <div>
                <h3 className="font-medium">Database stores ciphertext</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  The encrypted password and entry metadata are stored by the
                  backend. The data key is wrapped with a password-derived key
                  and with a recovery key.
                </p>
              </div>
            </li>
            <li className="grid gap-2 py-5 sm:grid-cols-[3rem_1fr] sm:gap-5">
              <span className="font-mono text-xs text-muted">04</span>
              <div>
                <h3 className="font-medium">Reveal returns plaintext</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  An authenticated reveal request is decrypted by the API and
                  the plaintext password is returned to the browser.
                </p>
              </div>
            </li>
          </ol>
          <p className="mt-5 border-l-2 border-accent pl-4 text-sm leading-6 text-foreground">
            Security boundary: the server receives plaintext passwords before
            encrypting them. This is server-side encryption at rest, not
            client-side or zero-knowledge encryption.
          </p>
        </div>
      </CaseSection>

      <CaseSection title="Phishing model &amp; results">
        <div className="max-w-3xl">
          <p className="mb-5 leading-7 text-muted">
            Phishing detection uses two stacked scikit-learn models. Logistic
            regression scores the URL&apos;s character n-grams, then a random
            forest combines that score with features extracted from the URL.
          </p>
          <p className="leading-7 text-muted">
            For deployment, I use the 16-tree forest by default. If needed, the
            original 200-tree model can be selected by setting{" "}
            <code className="rounded-sm bg-surface px-1.5 py-0.5 font-mono text-xs">
              PHISHING_MODEL_PATH=ml/model.joblib
            </code>{" "}
            in the backend environment.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-y border-border text-left text-sm">
              <caption className="sr-only">Reported phishing model results</caption>
              <thead>
                <tr className="border-b border-border text-muted">
                  <th scope="col" className="py-3 pr-5 font-medium">Model</th>
                  <th scope="col" className="py-3 pr-5 font-medium">Reported result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <th scope="row" className="py-4 pr-5 align-top font-medium">
                    16 trees (default)
                  </th>
                  <td className="py-4 leading-6 text-muted">
                    Threshold 0.685; 6.1% false-positive rate on the reported
                    held-out evaluation, against a 2% target.
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="py-4 pr-5 align-top font-medium">
                    200 trees (selectable)
                  </th>
                  <td className="py-4 leading-6 text-muted">
                    Threshold 0.678; 88.3% caught on 300 Fresh OpenPhish URLs,
                    and 86.8% correctly allowed on 46,949 unseen Tranco domains
                    (13.2% false positives).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted">
            The two models were evaluated on different datasets, so these
            figures are not a direct comparison.
          </p>
          <a
            href="https://github.com/limbuamardeep/secure-vault/blob/main/README.md#phishing-model"
            target="_blank"
            rel="noreferrer"
            className="mt-4 text-link"
          >
            Model details in README <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </CaseSection>

      <CaseSection title="Threat model">
        <div className="max-w-3xl">
          <p className="mb-5 leading-7 text-muted">
            I focused the threat model on the browser and session, account
            recovery, authentication, and stored vault data. It describes the
            application design rather than a formal penetration test.
          </p>
          <ul className="space-y-4 leading-7 text-muted">
            <li>
              <strong className="font-medium text-foreground">Assets:</strong>{" "}
              vault passwords, account credentials, access tokens, recovery
              keys, and the per-user data key.
            </li>
            <li>
              <strong className="font-medium text-foreground">Browser/session:</strong>{" "}
              a browser-side XSS issue could expose an access token stored in
              sessionStorage; the API receives plaintext passwords during
              create and reveal flows.
            </li>
            <li>
              <strong className="font-medium text-foreground">Authentication:</strong>{" "}
              guessing, email enumeration, reusable recovery keys, and
              long-lived sessions after password changes are risks to address.
            </li>
            <li>
              <strong className="font-medium text-foreground">Data storage:</strong>{" "}
              AES-GCM protects stored password values, while metadata and
              operational handling of keys remain part of the security
              boundary.
            </li>
          </ul>
          <p className="mt-5 text-sm leading-6 text-muted">
            This case study focuses on the application code; deployment
            configuration and runtime testing are outside its scope.
          </p>
        </div>
      </CaseSection>

      <CaseSection title="Known limitations">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm leading-6 text-muted">
            I found the following issues in the authentication and session
            flows. They describe code behavior, not testing of a live deployment.
          </p>
          <ul className="list-disc space-y-3 pl-5 leading-7 text-muted">
            {limitations.map((limitation) => (
              <li key={limitation}>{limitation}</li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
            <li>
              <a
                className="underline underline-offset-4 hover:text-foreground"
                href="https://github.com/limbuamardeep/secure-vault/blob/main/backend/app/routes/auth.py"
                target="_blank"
                rel="noreferrer"
              >
                Authentication routes
              </a>
            </li>
            <li>
              <a
                className="underline underline-offset-4 hover:text-foreground"
                href="https://github.com/limbuamardeep/secure-vault/blob/main/backend/app/keycache.py"
                target="_blank"
                rel="noreferrer"
              >
                Session key cache
              </a>
            </li>
            <li>
              <a
                className="underline underline-offset-4 hover:text-foreground"
                href="https://github.com/limbuamardeep/secure-vault/blob/main/frontend/components/SessionProvider.tsx"
                target="_blank"
                rel="noreferrer"
              >
                Frontend session storage
              </a>
            </li>
          </ul>
        </div>
      </CaseSection>

      <CaseSection title="Controls &amp; remediation">
        <div className="max-w-3xl">
          <p className="leading-7 text-muted">
            I keep the current controls separate from the limitations above.
            I cannot trace a specific remediation for each limitation in the
            project records.
          </p>
          <h3 className="mt-7 text-sm font-semibold">Current implementation</h3>
          <p className="mt-2 leading-7 text-muted">
            Current safeguards include Scrypt-based key derivation, AES-GCM
            encryption, JWT-protected vault routes, per-user entry ownership
            checks, and phishing URL screening.
          </p>
        </div>
      </CaseSection>

      <CaseSection title="Built with">
        <ul className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-muted">
          {secureVault.stack.map((item) => (
            <li key={item} className="after:ml-3 after:content-['·'] last:after:content-none">
              {item}
            </li>
          ))}
        </ul>
      </CaseSection>
    </article>
  );
}
