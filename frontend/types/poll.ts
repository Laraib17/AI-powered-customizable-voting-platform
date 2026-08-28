export type VotingType = "single" | "Ranked" | "Multiple"

export interface pollOption {
    id: string;
    text: string;
    votes: number;
}

export interface AIAnalysis {
    summary: string;
    KeyArgumentsForWinner: String[];
    SentimentBreakdown: {
        poistive: number;
        neutral: number;
        critical: number;
    };
    anamolyFlag?: Boolean;
}

export interface Poll {
    id: string;
    title: string;
    description: string;
    category: string;
    votingType: VotingType;
    options: pollOption[];
    totalVotes: number;
    createdAt: string;
    expiresAt?: string;
    requiresReason?: boolean;
    aiInsights?: AIAnalysis;
}

export interface VoteSubmission {
    pollID: string;
    selectedOptinIds: string[];
    rankedOPtionIDs: string[];
    voterReason: string;
}