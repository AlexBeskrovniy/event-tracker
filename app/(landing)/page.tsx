import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth/server';
import Header from '../components/Header';

export default async function Home() {
    let session;

    try {
        const res = await auth.getSession();
        session = res.data;
    } catch (err) {
        console.error('Session check failed', err);
    }

    if (session?.user) {
        redirect('/app/personal')
    };

    return (
        <>
            <Header user={null} />
            <h1>Home page</h1>
            <p>Welcome to the Event Tracker app.</p>
        </>
    );
}
