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
                            <div>{calendar.name}</div>
                            <Link href={`app/${calendar.slug}`}>Link to calendar</Link>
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