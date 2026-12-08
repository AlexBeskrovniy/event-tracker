import { useState } from "react";
import { iconsStrokeWidth } from "@/lib/constants";
import { Plus } from "lucide-react";
import Dialog from "@/app/components/ui/Dialog";
import EventForm from "@/app/components/EventForm";

type EventFormModalProps = {
    formDefaultDate: string;
}

export default function EventFormModal({ formDefaultDate }: EventFormModalProps) {
    const [dialogOpen, setDialogOpen] = useState<boolean>(false)

    return (
        <>
            <button
                className='h-12 w-full bg-accent text-foreground flex-center mx-auto cursor-pointer fixed left-0 bottom-0'
                onClick={() => setDialogOpen(true)}
            >
                <Plus className='size-6' strokeWidth={iconsStrokeWidth} />
            </button>
            <Dialog isOpen={dialogOpen} setOpen={setDialogOpen} closeBtn>
                <EventForm defaultDate={formDefaultDate} />
            </Dialog>
        </>
    );
}
