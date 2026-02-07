import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type UserRole = 'admin' | 'doctor' | 'patient'

export interface User {
  id: string
  name: string
  firstName?: string
  lastName?: string
  email: string
  role: UserRole
  phone?: string
  gender?: string
  birthDate?: string
  avatar?: string
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => void
  setUser: (user: User) => void
  setToken: (token: string) => void
}

interface RegisterData {
  firstName: string
  lastName: string
  email: string
  password: string
  role: UserRole
  phone: string
  gender: string
  birthDate: string
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        // TODO: Replace with actual API call
        // For now, simulate login
        const mockUser: User = {
          id: '1',
          name: 'Test User',
          firstName: 'Test',
          lastName: 'User',
          email,
          role: email.includes('admin') ? 'admin' : email.includes('doctor') ? 'doctor' : 'patient',
        }
        const mockToken = 'mock-jwt-token'

        set({
          user: mockUser,
          token: mockToken,
          isAuthenticated: true,
        })
      },

      register: async (data: RegisterData) => {
        // TODO: Replace with actual API call
        const mockUser: User = {
          id: Date.now().toString(),
          name: `${data.firstName} ${data.lastName}`,
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          role: data.role,
          phone: data.phone,
          gender: data.gender,
          birthDate: data.birthDate,
        }
        const mockToken = 'mock-jwt-token'

        set({
          user: mockUser,
          token: mockToken,
          isAuthenticated: true,
        })
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        })
      },

      setUser: (user: User) => {
        set({ user, isAuthenticated: true })
      },

      setToken: (token: string) => {
        set({ token })
      },
    }),
    {
      name: 'auth-storage',
    }
  )
)

