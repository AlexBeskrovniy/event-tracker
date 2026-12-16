import Link from 'next/link';
import type { Metadata } from 'next';
import Header from '@/app/components/Header';

export const metadata: Metadata = {
    title: 'Privacy Policy — Event Tracker',
    description: 'Privacy policy for the Event Tracker application.',
};

export default function PrivacyPolicyPage() {
    return (
        <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-4 sm:px-6">
            <Header user={null} />

            <main className="flex-1 py-10 text-left sm:py-14">
                <div className="rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-8">
                    <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                        Privacy Policy
                    </h1>
                    <p className="mt-2 text-xs text-muted">
                        Last updated: December 2026
                    </p>

                    <div className="mt-8 flex flex-col gap-6 text-sm leading-relaxed text-muted">
                        <section className="flex flex-col gap-2">
                            <h2 className="text-base font-semibold text-foreground">
                                1. Information We Collect
                            </h2>
                            <p>
                                When you sign up or sign in to Event Tracker using email or
                                Google Sign-In, we store basic account information needed to
                                identify your account: your name, email address, and optional
                                profile picture. We also store the calendars and events you
                                create inside the app.
                            </p>
                        </section>

                        <section className="flex flex-col gap-2">
                            <h2 className="text-base font-semibold text-foreground">
                                2. How We Use Your Information
                            </h2>
                            <p>
                                Your data is used solely to authenticate you, display your
                                calendars and events, and keep your account secure. We do not
                                sell your personal data, use it for advertising, or share it
                                with third parties outside our hosting and database providers
                                (Vercel and Neon).
                            </p>
                        </section>

                        <section className="flex flex-col gap-2">
                            <h2 className="text-base font-semibold text-foreground">
                                3. Cookies
                            </h2>
                            <p>
                                Event Tracker uses essential HTTP-only cookies strictly for
                                maintaining your authenticated session. No third-party tracking
                                or marketing cookies are used.
                            </p>
                        </section>

                        <section className="flex flex-col gap-2">
                            <h2 className="text-base font-semibold text-foreground">
                                4. Data Deletion &amp; Contact
                            </h2>
                            <p>
                                You can delete your events at any time directly inside the app.
                                To request full deletion of your account and associated data,
                                contact us at{' '}
                                <a
                                    href="mailto:alex.beskrovniy.dev@gmail.com"
                                    className="text-foreground underline underline-offset-4 hover:opacity-80"
                                >
                                    alex.beskrovniy.dev@gmail.com
                                </a>
                                .
                            </p>
                        </section>
                    </div>

                    <div className="mt-8 border-t border-border pt-5">
                        <Link
                            href="/"
                            className="text-sm text-muted underline underline-offset-4 transition-colors hover:text-foreground"
                        >
                            Back to home
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
