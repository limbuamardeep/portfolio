import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

export type Writeup = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  content: string;
};

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  });
}

const writeupsDirectory = path.join(process.cwd(), "content", "writeups");

function isString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

async function readWriteup(filename: string): Promise<Writeup | null> {
  const source = await readFile(path.join(writeupsDirectory, filename), "utf8");
  const parsed = matter(source);

  if (parsed.data.draft === true) return null;

  const { title, summary, date, tags } = parsed.data;
  if (
    !isString(title) ||
    !isString(summary) ||
    !isString(date) ||
    !Array.isArray(tags) ||
    !tags.every(isString)
  ) {
    throw new Error(`Invalid writeup frontmatter in ${filename}.`);
  }

  return {
    slug: filename.slice(0, -3),
    title,
    summary,
    date,
    tags,
    content: parsed.content.trim(),
  };
}

export async function getWriteups(): Promise<Writeup[]> {
  const filenames = (await readdir(writeupsDirectory))
    .filter((filename) => filename.endsWith(".md") && !filename.startsWith("_"))
    .sort();
  const entries = await Promise.all(filenames.map(readWriteup));

  return entries
    .filter((entry): entry is Writeup => entry !== null)
    .sort((first, second) => second.date.localeCompare(first.date));
}

export async function getWriteup(slug: string): Promise<Writeup | undefined> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return undefined;
  return (await getWriteups()).find((writeup) => writeup.slug === slug);
}
