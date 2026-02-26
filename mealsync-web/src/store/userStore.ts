import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
    id: string
    email: string
    dietaryPreference?: 'vegetarian' | 'keto' | 'none'
    googleToken?: string
}

interface UserState {
    user: User | null
    isAuthenticated: boolean
    setUser: (user: User) => void
    logout: () => void
}

export const useUserStore = create<UserState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            setUser: (user) => set({ user, isAuthenticated: true }),
            logout: () => set({ user: null, isAuthenticated: false })
        }),
        {
            name: 'mealsync-user'
        }
    )
)
