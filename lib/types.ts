export type EventPriority = 'low' | 'medium' | 'high';

export type DateRange = {
    start: string;
    end: string;
}

export type ChangeMonthFunc = (dir: 1 | -1) => void;

// type ActionResponse = {}
