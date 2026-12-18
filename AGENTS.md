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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Imported application architecture

- Preserve the existing multi-app TanStack Start structure and behavior unless explicitly asked to change them, because this repository was imported as-is.
- Keep the user's external Supabase and the existing Lovable AI Gateway integration; do not enable Lovable Cloud or substitute providers without an explicit request.

## SKY FLOW event bus

- Keep the bus tests in `src/test/lab-events.test.ts`, using simulated stored rows and a mocked scenario engine, because validation must not call live integrations or navigate the UI.
- Validate child-source ownership through the existing parent relation rather than adding an owner column, because child rows need the same isolation without speculative schema changes.
- Distinguish local catalog coverage from deployed SQL verification in roadmap.md, because source declarations do not prove live tables, policies or delivery.
