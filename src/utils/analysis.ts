import { RoleSkill, UserSkill } from '../types';
import { normalizeSkill } from './normalization';

export interface GapResult {
    skill: string;
    status: 'matched' | 'partial' | 'missing';
    importance: number;
    reason: string;
}

export const analyzeGaps = (roleSkills: RoleSkill[], userSkills: UserSkill[]): GapResult[] => {
    const userSkillMap = new Map<string, number>();

    // Create optimized map of user skills (normalized) -> proficiency
    userSkills.forEach(us => {
        userSkillMap.set(normalizeSkill(us.skill).toLowerCase(), us.proficiency);
    });

    return roleSkills.map(rs => {
        const normalizedRoleSkill = normalizeSkill(rs.skill);
        const userProficiency = userSkillMap.get(normalizedRoleSkill.toLowerCase());

        // Logic for status
        let status: 'matched' | 'partial' | 'missing' = 'missing';
        let reason = 'You have not listed this skill.';

        if (userProficiency !== undefined) {
            // Simple logic: if exist, it matches? Or needs level?
            // Prompt says: "Strong match, Partial match, Missing"
            // Let's say:
            // Role Importance 3 (Essential) needs Proficiency 2+ to be Strong?
            // For now: 
            // If proficiency >= importance: Matched
            // If proficiency < importance: Partial

            if (userProficiency >= rs.importance) {
                status = 'matched';
                reason = 'You meet the proficiency requirements.';
            } else {
                status = 'partial';
                reason = `Proficiency gap: Required level ${rs.importance}, you have ${userProficiency}.`;
            }
        }

        return {
            skill: rs.skill, // Display original role skill name
            status,
            importance: rs.importance,
            reason
        };
    }).sort((a, b) => {
        // Sort by importance (desc) then by status (missing > partial > matched)
        if (a.importance !== b.importance) return b.importance - a.importance;
        const statusOrder = { 'missing': 0, 'partial': 1, 'matched': 2 };
        return statusOrder[a.status] - statusOrder[b.status];
    });
};
