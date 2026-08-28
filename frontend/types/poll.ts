export type VotingType = 'single' | 'multiple' | 'ranked';

export interface PollOption {
    id: string;
    text: string;
    votes: number;
}

export interface AIAnalysis {
    summary: string;
    keyArgumentsForWinner: string[];
    sentimentBreakdown: {
        positive: number;
        neutral: number;
        critical: number;
    };
    anomalyFlag?: boolean;
}

export interface Poll {
    id: string;
    title: string;
    description: string;
    category: string;
    votingType: VotingType;
    options: PollOption[];
    totalVotes: number;
    createdAt: string;
    expiresAt?: string;
    requiresReason?: boolean;
    aiInsights?: AIAnalysis;
}

export interface VoteSubmission {
    pollId: string;
    selectedOptionIds: string[];
    rankedOptionIds?: string[];
    voterReason?: string;
}
