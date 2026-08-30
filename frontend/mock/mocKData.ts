import { Poll } from "../types/poll";
export const INITIAL_POLLS: Poll[] = [
    {
        id: 'poll1',
        title: 'a',
        description: "",
        category: "",
        votingType: "single",
        options: [{ id: "opt1", text: "a", votes: 142 }, { id: "opt1", text: "a", votes: 142 }],
        totalVotes: 1,
        createdAt: '',
        requiresReason: true,
        aiInsights: {
            summary: "",
            keyArgumentsForWinner: [],
            sentimentBreakdown: { positive: 1, neutral: 1, critical: 1 },
            anomalyFlag: false

        },

    }
]