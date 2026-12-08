import { PropsWithChildren } from 'react';
import Spinner from '@/app/components/ui/Spinner';

type FormButtonProps = {
    text?: string
    loading?: boolean;
}

export default function FormButton({ text, loading, children }: PropsWithChildren<FormButtonProps>) {
    return (
        <button
            className='bg-accent text-foreground'
            disabled={loading}
        >
            { loading
                ? <Spinner />
                : text
                    ? text
                    : children
            }
        </button>
    );
}
