import { DecryptText } from "@/components/DecryptText";
import { WriteupList } from "@/components/WriteupList";
import { getWriteups } from "@/lib/writeups";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Writeups",
  description:
    "Technical project writeups and development notes by Amardeep Limbu.",
  path: "/writeups",
});

export default async function WriteupsPage() {
  const writeups = await getWriteups();

  return (
    <div className="page-width rise-in py-14 md:py-20">
      <header className="max-w-2xl pb-10">
        <h1 className="page-title"><DecryptText text="Writeups" /></h1>
        <p className="mt-5 text-lg leading-8 text-muted">
          Technical notes and project writeups.
        </p>
      </header>

      {writeups.length === 0 ? (
        <div className="border-y border-border py-8">
          <h2 className="text-lg font-medium">No writeups published yet.</h2>
          <p className="mt-2 leading-7 text-muted">New notes will appear here.</p>
        </div>
      ) : (
        <WriteupList writeups={writeups} />
      )}
    </div>
  );
}
