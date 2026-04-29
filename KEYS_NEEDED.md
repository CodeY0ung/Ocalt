# Required Keys

| Key name | Purpose | Issue URL | Free plan | Env var |
| --- | --- | --- | --- | --- |
| Supabase URL | Database, Auth, Realtime | https://supabase.com/dashboard | Yes | NEXT_PUBLIC_SUPABASE_URL |
| Supabase anon key | Browser Auth client | https://supabase.com/dashboard | Yes | NEXT_PUBLIC_SUPABASE_ANON_KEY |
| Supabase service role key | Server-only admin jobs and protected mutations | https://supabase.com/dashboard | Yes | SUPABASE_SERVICE_ROLE_KEY |
| ipinfo token | Country detection fallback | https://ipinfo.io/signup | Yes | IPINFO_TOKEN |
| OpenAI API key | Future GNOSIS assistant experiments | https://platform.openai.com/api-keys | Paid | OPENAI_API_KEY |

## Current status

- Supabase project URL, anon key, and service role key were provided and configured locally in `.env.local`.
- `.env.local` is ignored by Git and must not be committed.
- OAuth providers still need to be enabled in the Supabase dashboard before Google/Apple sign-in works in production.

## .env template

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
IPINFO_TOKEN=
NEXT_PUBLIC_APP_URL=http://localhost:3000
GNOSIS_ENABLED=false
OPENAI_API_KEY=
```

## Work possible before keys

- Build and test the UI with local mock boards and posts.
- Verify protected flows with a local sign-in simulation.
- Run `/api/search` and `/api/geo` with mock responses.
- Apply `supabase.schema.sql` after a Supabase project is created.
