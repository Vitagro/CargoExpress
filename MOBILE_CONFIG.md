# Configuration mobile — CargoExpress

Cet app est 100% statique (pas de serveur) — Supabase est appelé directement
depuis le navigateur/l'app avec la clé publique (`anon key`), protégée par les
règles RLS de la base de données. Aucune clé secrète n'est nécessaire ici.

## ✅ Déjà configuré (rien à faire)

| Où | Quoi |
|---|---|
| Vercel → Project → Settings → Environment Variables | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| GitHub → Settings → Secrets and variables → Actions | `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD` (signature Android) |
| `.github/workflows/android-release.yml` | Mêmes valeurs Supabase (publiques, sans risque à committer) |

## ⚠️ À faire toi-même (une seule fois)

1. **Exécuter le schéma SQL** — Dashboard Supabase (projet `jkrqlqrkvvmmmyjbdcrn`) →
   SQL Editor → coller le contenu de `supabase/schema.sql` → Run.
2. **Créer ton compte Super Admin** — instructions en bas du même fichier
   `supabase/schema.sql` (créer un utilisateur dans Authentication → Users,
   puis lier son UUID au rôle `super_admin` via un `INSERT`).

## Si tu changes de projet Supabase plus tard

Remplace la valeur dans les **3 endroits** ci-dessus (Vercel, workflow CI,
et si besoin ton `.env.local` pour le développement local) — sinon le site
web et les builds mobiles continueront de pointer vers l'ancien projet.
