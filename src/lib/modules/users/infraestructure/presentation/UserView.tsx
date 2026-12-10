import { supabase } from '@/lib/supabase'
import { useEffect, useState } from 'react'
import { View } from 'react-native'
import Account from './components/account'
import Auth from './components/Auth'



export function UserView() {
  const [userId, setUserId] = useState<string | null>(null)
  const [email, setEmail] = useState<string | undefined>(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUserId(session.user.id)
        setEmail(session.user.email)
      }
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUserId(session.user.id)
        setEmail(session.user.email)
      } else {
        setUserId(null)
        setEmail(undefined)
      }
    })


    return () => {
      subscription.unsubscribe()
    }
  }, [])

  return (
    <View style={{ flex: 1 }}>
      {userId ? <Account userId={''}/> : <Auth />}
    </View>
  )
}