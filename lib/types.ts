export type EventPriority = 'low' | 'medium' | 'high';

export type DateRange = {
    start: string;
    end: string;
}

export type ChangeMonthFunc = (dir: 1 | -1) => void;

type ZodTreeifyErrors = {
    errors: string[],
    properties?: Record<string, { errors?: string[] }>
}

export type ActionResponse = {
  success: boolean;
  message: string;
  errors?: ZodTreeifyErrors
  error?: string;
}

