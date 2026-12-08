import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth/server'
import { getCurrentMonthParam } from '@/lib/helpers'

const authMiddleware = auth.middleware({
    loginUrl: '/auth/signin',
})

export default async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl

    // Check Neon Auth session cookies
    if (pathname === '/') {
        const hasSessionCookie =
            request.cookies.has('__Secure-neon-auth.session_token') ||
            request.cookies.has('neon-auth.session_token')

        if (hasSessionCookie) {
            return NextResponse.redirect(new URL(`/app/personal/${getCurrentMonthParam()}`, request.url))
        }

        return NextResponse.next()
    }

    // Neon Auth middleware controls all protected routes
    return authMiddleware(request)
}

export const config = {
    matcher: [
        '/',
        '/app',
        '/app/:calendar*'
    ]
}
