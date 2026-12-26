# Amardeep Limbu - Portfolio

A Next.js App Router portfolio built with TypeScript, Tailwind CSS, and pnpm.

## Development

Requires Node.js 22 and pnpm 12.

```sh
pnpm install
pnpm dev
```

## Checks

```sh
pnpm lint
pnpm typecheck
pnpm audit --prod --audit-level high
pnpm build
```

The GitHub Actions workflow runs the same checks on pushes to `main` and pull
requests.

## Writeups

Writeups are Markdown files in `content/writeups/`. Copy
`content/writeups/_template.md`, replace its example frontmatter and content,
and set `draft: false` or remove the `draft` property to publish it. Draft
files are not listed or built as pages. Raw HTML is not enabled when Markdown
is rendered.

## Security and deployment

The app sets a Content Security Policy and browser security headers in
`next.config.ts`. The policy permits inline scripts for Next.js hydration; do
not add inline event handlers, third-party scripts, or unreviewed content.
There are no runtime secrets or external service credentials in this app.

Deploy the repository to Vercel using the standard Next.js project settings.
No environment variables are required for the portfolio.
