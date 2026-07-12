-- ================================================================
--  CargoExpress — Schéma Supabase
--  Powered by Vita Tech
--  Exécuter dans : Supabase Dashboard > SQL Editor > New Query
-- ================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── PROFILS (miroir des comptes client/chauffeur + comptes admin) ──
-- Les comptes client/chauffeur restent gérés en local (localStorage) sur l'appareil ;
-- cette table sert de registre partagé pour le Super Admin (visibilité cross-device)
-- et pour l'authentification réelle des comptes super_admin (via Supabase Auth).
CREATE TABLE IF NOT EXISTS profiles (
  id                UUID PRIMARY KEY,
  name              TEXT NOT NULL,
  email             TEXT,
  phone             TEXT,
  role              TEXT NOT NULL CHECK (role IN ('client','driver','super_admin')),
  is_business       BOOLEAN DEFAULT FALSE,
  business_name     TEXT,
  business_tax_id   TEXT, -- ICE / identifiant fiscal
  billing_address   TEXT,
  is_active         BOOLEAN DEFAULT TRUE,
  created_at        TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON profiles(role);

-- Ajout des champs entreprise (client/chauffeur "société") — sans danger à
-- rejouer sur une base déjà créée avec l'ancien schéma.
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS business_name   TEXT;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS business_tax_id TEXT;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS billing_address TEXT;

-- ── PERMISSIONS PAR RÔLE (gérées par le Super Admin) ──────────
CREATE TABLE IF NOT EXISTS role_permissions (
  role                TEXT PRIMARY KEY,
  can_view_users      BOOLEAN DEFAULT FALSE,
  can_view_deliveries BOOLEAN DEFAULT FALSE,
  can_view_payments   BOOLEAN DEFAULT FALSE,
  can_manage_pricing  BOOLEAN DEFAULT FALSE,
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);
INSERT INTO role_permissions (role, can_view_users, can_view_deliveries, can_view_payments, can_manage_pricing) VALUES
  ('client',      FALSE, FALSE, FALSE, FALSE),
  ('driver',      FALSE, TRUE,  FALSE, FALSE),
  ('super_admin', TRUE,  TRUE,  TRUE,  TRUE)
ON CONFLICT (role) DO NOTHING;

-- ── ROW LEVEL SECURITY ─────────────────────────────────────────
ALTER TABLE profiles         ENABLE ROW LEVEL SECURITY;
ALTER TABLE role_permissions ENABLE ROW LEVEL SECURITY;

-- L'app (clé anon, sans session) peut créer un profil lors de l'inscription,
-- mais JAMAIS avec le rôle super_admin — ce rôle ne peut être créé que
-- manuellement ici, dans le SQL Editor, en liant l'id à un utilisateur
-- Supabase Auth existant (voir instructions en bas de fichier).
DROP POLICY IF EXISTS insert_own_profile ON profiles;
CREATE POLICY insert_own_profile ON profiles
  FOR INSERT TO anon, authenticated
  WITH CHECK (role IN ('client','driver'));

-- Seul un super_admin authentifié (Supabase Auth) peut lire la liste des profils.
DROP POLICY IF EXISTS admin_read_profiles ON profiles;
CREATE POLICY admin_read_profiles ON profiles
  FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'super_admin'));

-- Seul un super_admin authentifié peut modifier un profil (rôle, statut actif...).
DROP POLICY IF EXISTS admin_update_profiles ON profiles;
CREATE POLICY admin_update_profiles ON profiles
  FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'super_admin'));

-- Un super_admin authentifié peut lire et modifier la matrice de droits.
DROP POLICY IF EXISTS admin_read_permissions ON role_permissions;
CREATE POLICY admin_read_permissions ON role_permissions
  FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'super_admin'));

DROP POLICY IF EXISTS admin_update_permissions ON role_permissions;
CREATE POLICY admin_update_permissions ON role_permissions
  FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'super_admin'));

-- ================================================================
--  CRÉER VOTRE COMPTE SUPER ADMIN (à faire une seule fois)
-- ================================================================
--  1. Dashboard > Authentication > Users > "Add user"
--     Créez un utilisateur avec votre email + mot de passe, copiez son UUID.
--  2. Exécutez ensuite (en remplaçant l'UUID et le nom) :
--
--     INSERT INTO profiles (id, name, role, is_business)
--     VALUES ('COLLEZ-L-UUID-ICI', 'Super Admin', 'super_admin', true);
--
--  3. Connectez-vous sur /admin dans l'app avec cet email + mot de passe.
-- ================================================================
