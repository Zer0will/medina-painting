# Medina Painting

## Website quality review

Run `pnpm check` and `pnpm build` with the pinned pnpm version. Delivery regression checks: `pnpm exec vitest run client/src/lib/inquiry.test.ts`.

Set `VITE_FORMSPREE_ENDPOINT` to the owner-approved Formspree form URL for direct delivery. Without it, the form explicitly opens an email draft to the existing company email; the visitor must send it. Success appears only after the provider accepts the request. Verify actual inbox receipt before publishing; automated checks use a mock provider and send no messages.

Review deployment mapping before merging: this repository advertises medina-painting.vercel.app, while the linked portfolio uses medina-painting-main.vercel.app. The gallery's Unsplash inspiration grid is now labeled representative imagery. Existing business details, selected testimonials, and project photos still require owner confirmation.
