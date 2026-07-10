'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { supabase } from '@/lib/supabase'
import { Shield } from 'lucide-react'

interface Profile {
  id: string
  name: string
  email: string | null
  phone: string | null
  role: 'client' | 'driver' | 'super_admin'
  is_business: boolean
  is_active: boolean
  created_at: string
}

interface RolePermissions {
  role: string
  can_view_users: boolean
  can_view_deliveries: boolean
  can_view_payments: boolean
  can_manage_pricing: boolean
}

const MODULE_LABELS: Record<string, string> = {
  can_view_users: 'Utilisateurs',
  can_view_deliveries: 'Livraisons',
  can_view_payments: 'Paiements',
  can_manage_pricing: 'Tarification',
}

export default function AdminPage() {
  const [session, setSession] = useState<any>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [checking, setChecking] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [permissions, setPermissions] = useState<RolePermissions[]>([])

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setChecking(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session) { setIsAdmin(false); return }
    supabase.from('profiles').select('*').eq('id', session.user.id).maybeSingle().then(({ data }) => {
      setIsAdmin(data?.role === 'super_admin')
    })
  }, [session])

  useEffect(() => {
    if (!isAdmin) return
    loadData()
  }, [isAdmin])

  async function loadData() {
    const [{ data: p }, { data: perms }] = await Promise.all([
      supabase.from('profiles').select('*').order('created_at', { ascending: false }),
      supabase.from('role_permissions').select('*').order('role'),
    ])
    setProfiles(p || [])
    setPermissions(perms || [])
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError('Identifiants invalides.')
  }

  async function togglePermission(role: string, key: keyof RolePermissions, value: boolean) {
    await supabase.from('role_permissions').update({ [key]: value, updated_at: new Date().toISOString() }).eq('role', role)
    loadData()
  }

  async function toggleUserActive(id: string, is_active: boolean) {
    await supabase.from('profiles').update({ is_active }).eq('id', id)
    loadData()
  }

  async function logout() {
    await supabase.auth.signOut()
  }

  if (checking) return null

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <Card className="w-full max-w-sm">
          <CardHeader className="text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-2 mx-auto bg-primary/10">
              <Shield className="h-7 w-7 text-primary" />
            </div>
            <CardTitle>Super Admin</CardTitle>
            <CardDescription>Accès réservé à l'administration CargoExpress</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="admin-email">Email</Label>
                <Input id="admin-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-password">Mot de passe</Label>
                <Input id="admin-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button type="submit" className="w-full">Se connecter</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-sm text-center p-6">
          <p className="mb-4">Ce compte n'a pas les droits Super Admin.</p>
          <Button variant="outline" onClick={logout}>Se déconnecter</Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Shield className="h-6 w-6 text-primary" /> Administration CargoExpress</h1>
        <Button variant="outline" onClick={logout}>Se déconnecter</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Onglet des droits</CardTitle>
          <CardDescription>Permissions par rôle — cochez pour autoriser l'accès à un module</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 pr-4">Rôle</th>
                {Object.values(MODULE_LABELS).map((label) => <th key={label} className="text-center py-2 px-3">{label}</th>)}
              </tr>
            </thead>
            <tbody>
              {permissions.map((p) => (
                <tr key={p.role} className="border-b last:border-0">
                  <td className="py-2 pr-4 font-medium">{p.role}</td>
                  {Object.keys(MODULE_LABELS).map((key) => (
                    <td key={key} className="text-center py-2 px-3">
                      <input
                        type="checkbox"
                        disabled={p.role === 'super_admin'}
                        checked={(p as any)[key]}
                        onChange={(e) => togglePermission(p.role, key as keyof RolePermissions, e.target.checked)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Utilisateurs</CardTitle>
          <CardDescription>Comptes enregistrés (client/chauffeur), visible sur tous les appareils</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 pr-4">Nom</th>
                <th className="text-left py-2 pr-4">Email</th>
                <th className="text-left py-2 pr-4">Téléphone</th>
                <th className="text-left py-2 pr-4">Rôle</th>
                <th className="text-left py-2 pr-4">Entreprise</th>
                <th className="text-left py-2 pr-4">Actif</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {profiles.map((u) => (
                <tr key={u.id} className="border-b last:border-0">
                  <td className="py-2 pr-4">{u.name}</td>
                  <td className="py-2 pr-4">{u.email || '—'}</td>
                  <td className="py-2 pr-4">{u.phone || '—'}</td>
                  <td className="py-2 pr-4">{u.role}</td>
                  <td className="py-2 pr-4">{u.is_business ? '✅' : '—'}</td>
                  <td className="py-2 pr-4">{u.is_active ? '✅' : '❌'}</td>
                  <td className="py-2">
                    {u.role !== 'super_admin' && (
                      <Button size="sm" variant="outline" onClick={() => toggleUserActive(u.id, !u.is_active)}>
                        {u.is_active ? 'Désactiver' : 'Activer'}
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
