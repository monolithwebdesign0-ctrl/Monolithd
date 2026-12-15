<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All studio WhatsApp links use STUDIO_CONTACT.whatsappUrl from the shared content data so number updates reach every contact channel.
- Site sections live in src/components/site, content in src/data/studioContent.ts — imported from the original Monolith Design (AI Studio) repo, kept structurally intact for easy diffing.
- Existing imported images are served from public/assets; new uploaded blog images use Lovable Assets pointers to keep binaries out of the repository.
- Blog content lives in studioContent.ts and renders through a shared feed on the home page after packages and on /blog, so posts stay consistent without competing with quote requests.
- Package selections carry package names without monetary amounts through contact forms and WhatsApp helpers, so quote requests remain consistent across channels.
- Contact form posts to the raw server route /api/contact; it emails via Resend when RESEND_API_KEY is set, otherwise returns a mailto fallback — preserves the original behaviour.
