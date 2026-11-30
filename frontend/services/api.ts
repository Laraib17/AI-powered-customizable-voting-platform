import { Poll, VoteSubmission } from "../types/poll";
import { INITIAL_POLLS } from "../mock/mocKData";
const STORAGE_KEY = 'ai_voting_platform_polls';
const delay = (ms: number = 300): Promise<void> => (
    new Promise((resolve) => setTimeout(resolve, ms))
);
const getStorage = (): Poll[] => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_POLLS));
        return INITIAL_POLLS;
    }
    {
        try {
            return JSON.parse(raw)
        }
        catch {
            return INITIAL_POLLS;
        }
    }
};
const SetSoragePolls = (polls: Poll[]): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(polls));
}