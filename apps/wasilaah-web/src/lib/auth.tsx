/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useMemo, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { StorageKeys } from './seed'
import { readJson, removeKey, writeJson } from './storage'
import type { Role, User } from './types'

const KEY_CURRENT_USER = 'wasilaah.currentUser'

type AuthContextValue = {
  user: User | null
  login: (username: string, password: string) => { ok: true } | { ok: false; error: string }
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => readJson<User | null>(KEY_CURRENT_USER, null))

  const value = useMemo<AuthContextValue>(() => {
    return {
      user,
      login: (username: string, password: string) => {
        const users = readJson<User[]>(StorageKeys.users, [])
        const found = users.find(
          (u) => u.username.toLowerCase() === username.toLowerCase() && u.password === password,
        )
        if (!found) return { ok: false, error: 'Invalid username or password' }
        setUser(found)
        writeJson(KEY_CURRENT_USER, found)
        return { ok: true }
      },
      logout: () => {
        setUser(null)
        removeKey(KEY_CURRENT_USER)
      },
    }
  }, [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export function RequireAuth({
  children,
  role,
}: {
  children: React.ReactNode
  role?: Role
}) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (role && user.role !== role) return <Navigate to="/" replace />
  return <>{children}</>
}

