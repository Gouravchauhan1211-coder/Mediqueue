import { useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'

export function useAuth() {
  const { 
    user, profile, isLoading, isInitialized, error, initialize, 
    login, register, logout, updateProfile, clearError 
  } = useAuthStore()

  useEffect(() => {
    if (!isInitialized) initialize()
  }, [isInitialized, initialize])

  return {
    user,
    profile,
    isLoading,
    isInitialized,
    error,
    isAuthenticated: !!user,
    role: profile?.role || user?.role || null,
    isPatient: (profile?.role || user?.role) === 'patient',
    isDoctor: (profile?.role || user?.role) === 'doctor',
    isMediator: (profile?.role || user?.role) === 'mediator',
    login,
    // Stubs for OAuth/Phone features not yet implemented
    signInWithGoogle: async () => { throw new Error('Google sign-in not configured') },
    signInWithPhone: async () => { throw new Error('Phone sign-in not configured') },
    verifyPhoneOtp: async () => { throw new Error('Phone OTP not configured') },
    register,
    logout,
    updateProfile,
    clearError,
  }
}

export default useAuth
