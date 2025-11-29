import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        try {
          // Use server-side accessible URL (authorize runs on server)
          // Try multiple environment variable options
          const apiUrl = 
            process.env.API_URL || 
            process.env.NEXT_PUBLIC_API_URL || 
            'http://localhost:4000'
          
          const loginUrl = `${apiUrl}/api/auth/login`
          
          console.log('[AUTH] Calling API:', loginUrl)
          console.log('[AUTH] Email:', credentials.email)
          
          const res = await fetch(loginUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          })

          console.log('[AUTH] Response status:', res.status, res.statusText)

          if (!res.ok) {
            const errorText = await res.text().catch(() => '')
            let errorData = {}
            try {
              errorData = JSON.parse(errorText)
            } catch (e) {
              errorData = { message: errorText }
            }
            console.error('[AUTH] ❌ API error:', res.status, errorData)
            return null
          }

          const data = await res.json()
          console.log('[AUTH] ✅ API Response:', JSON.stringify(data, null, 2))
          
          // Handle wrapped response format: { data: { user: {...}, access_token: "..." } }
          const responseData = data.data || data
          console.log('[AUTH] Extracted data:', JSON.stringify(responseData, null, 2))
          
          // Check for user in response
          if (responseData && responseData.user && responseData.access_token) {
            const userData = {
              id: responseData.user.id,
              email: responseData.user.email,
              name: responseData.user.name,
              role: responseData.user.role,
              avatar: responseData.user.avatar || null,
              accessToken: responseData.access_token,
            }
            console.log('[AUTH] ✅ Returning user data:', userData)
            return userData
          }
          
          // Try alternative response structure (direct user and token)
          if (data.user && data.access_token) {
            const userData = {
              id: data.user.id,
              email: data.user.email,
              name: data.user.name,
              role: data.user.role,
              avatar: data.user.avatar || null,
              accessToken: data.access_token,
            }
            console.log('[AUTH] ✅ Returning user data (alt format):', userData)
            return userData
          }
          
          // If no user in response, log for debugging
          console.error('[AUTH] ❌ No user in response. Full response:', JSON.stringify(data, null, 2))
          return null
        } catch (error: any) {
          console.error('[AUTH] ❌ Fetch error:', error.message)
          console.error('[AUTH] Error stack:', error.stack)
          return null
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = user.role
        token.accessToken = (user as any).accessToken
      }
      return token
    },
    async session({ session, token }) {
      if (session.user && token) {
        // Safely assign token properties, handling undefined cases
        // Check if properties exist and are not functions
        const tokenId = typeof token.id === 'function' ? undefined : token.id
        const tokenRole = typeof token.role === 'function' ? undefined : token.role
        const tokenAccessToken = typeof token.accessToken === 'function' ? undefined : (token as any).accessToken
        
        if (tokenId) {
          (session.user as any).id = tokenId
        }
        if (tokenRole) {
          (session.user as any).role = tokenRole
        }
        if (tokenAccessToken) {
          ;(session as any).accessToken = tokenAccessToken
        }
      }
      return session
    },
  },
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt',
  },
})



