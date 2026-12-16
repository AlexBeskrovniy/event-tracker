import Link from 'next/link';

export default function Logo() {
    return (
        <Link href="/" className='flex-center gap-2 text-sm font-semibold text-foreground'>
            <img className='size-7' src="/logo.svg" width="28" height="28" alt="Event tracker app logo" />
            <span className='text-accent-gradient'>Event Tracker</span>
        </Link>

    );
}
