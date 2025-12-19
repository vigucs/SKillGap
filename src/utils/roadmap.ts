import { GapResult } from './analysis';

export interface RoadmapStep {
    id: string;
    skill: string;
    title: string;
    description: string;
    status: 'todo' | 'in-progress' | 'completed';
}

export const generateRoadmap = (gaps: GapResult[]): RoadmapStep[] => {
    // Filter only missing or partial skills
    const actionableGaps = gaps.filter(g => g.status !== 'matched');

    // Sort by importance (already done in gaps, but ensure high importance first)
    // In a real app, we would use dependency graph or LLM here.
    // For now: Essential -> Important -> Nice to have.

    return actionableGaps.map((gap, index) => ({
        id: `step-${index}`,
        skill: gap.skill,
        title: `Learn ${gap.skill}`,
        description: gap.status === 'missing'
            ? `Start from basics. Focus on core concepts of ${gap.skill}.`
            : `Bridge the gap. Advance your knowledge in ${gap.skill} to meet role requirements.`,
        status: 'todo'
    }));
};
