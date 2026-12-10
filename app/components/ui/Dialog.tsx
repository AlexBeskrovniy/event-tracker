'use client';

import { useRef, useEffect, type PropsWithChildren } from "react";
import { iconsStrokeWidth } from "@/lib/constants";
import { X } from "lucide-react";
import { type EventFormModalState } from "@/app/components/EventFormModal";

type DialogProps = {
    isOpen: boolean;
    setModalState: React.Dispatch<React.SetStateAction<EventFormModalState>>;
    closeBtn?: boolean;
}

export default function Dialog({ isOpen, setModalState, closeBtn, children }: PropsWithChildren<DialogProps>) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen && !dialog.open) {
            dialog.showModal();
        } else if (!isOpen && dialog.open) {
            dialog.close();
        }
    }, [isOpen]);

    function handleClose() {
        if (setModalState) {
            setModalState(prev => ({
                isOpen: false,
                mode: 'create',
                defaultData: {
                    date: prev.defaultData.date,
                    title: '',
                    priority: 'medium',
                    description: ''
                }
            }))
        }
    }

    function handleClick(event: React.MouseEvent<HTMLDialogElement>) {
        if (event.target === dialogRef.current) {
            handleClose();
        }
    }

    return (
        <dialog
            ref={dialogRef}
            className='size-full max-w-full max-h-full bg-transparent open:grid open:place-items-center backdrop:bg-black backdrop:opacity-90 backdrop:blur-3xl text-inherit'
            onClose={handleClose}
            onClick={handleClick}
        >
            { closeBtn && (
                <button
                    className='absolute top-8 right-8 size-11 cursor-pointer'
                    onClick={handleClose}
                >
                    <X className='size-8' strokeWidth={iconsStrokeWidth} />
                </button>
            )}
            <div className='size-fit'>
                {children}
            </div>
        </dialog>
    );

}

