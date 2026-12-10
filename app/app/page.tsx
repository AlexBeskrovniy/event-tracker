import Link from 'next/link';
import { getCalendars } from '@/lib/dal';
import CreateCalendar from '../components/CreateCalendar';
import Header from '@/app/components/Header';

export default async function App() {
    const { calendars, user } = await getCalendars();
   
    return (
        <>
        <Header user={user} />
        { calendars.length > 0
            ? (
                <ul>
                    {calendars.map(calendar => (
                        <li key={calendar.id}>
                            <Link href={`/app/${calendar.slug}`}>{calendar.name}</Link>
                        </li>
                    ))}
                </ul>
            )
            : (
                <CreateCalendar def={true} />
            )
        }
        </>
    );
}