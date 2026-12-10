import { iconsStrokeWidth } from "@/lib/constants";
import { Plus } from "lucide-react";
import { type Event } from "@/db/schema";
import Dialog from "@/app/components/ui/Dialog";
import EventForm from "@/app/components/EventForm";

export type EventFormModalState = {
    isOpen: boolean;
    defaultData: Partial<Event>;
    mode?: 'create' | 'edit';
}

type EventFormModalProps = {
    modalState: EventFormModalState;
    setModalState: React.Dispatch<React.SetStateAction<EventFormModalState>>
}

export default function EventFormModal({ modalState, setModalState }: EventFormModalProps) {
    return (
        <>
            <button
                className='h-12 w-full bg-accent text-foreground flex-center mx-auto cursor-pointer fixed left-0 bottom-0'
                onClick={() => setModalState(prev => ({...prev, isOpen: true}))}
            >
                <Plus className='size-6' strokeWidth={iconsStrokeWidth} />
            </button>
            <Dialog isOpen={modalState.isOpen} setModalState={setModalState} closeBtn>
                <EventForm
                    eventData={modalState.defaultData}
                    setModalState={setModalState}
                    mode={modalState.mode}
                />
            </Dialog>
        </>
    );
}
