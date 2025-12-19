import { describe, it, expect } from 'vitest';
import { normalizeSkill } from './normalization';
import { analyzeGaps } from './analysis';
import { RoleSkill, UserSkill } from '../types';

describe('Skill Normalization', () => {
    it('normalizes simple skills', () => {
        expect(normalizeSkill('React')).toBe('React');
        expect(normalizeSkill('react')).toBe('React');
    });

    it('maps known variations', () => {
        expect(normalizeSkill('js')).toBe('JavaScript');
        expect(normalizeSkill('node')).toBe('Node.js');
        expect(normalizeSkill('ml')).toBe('Machine Learning');
    });

    it('handles unknown skills gracefully', () => {
        expect(normalizeSkill('UnknownFramework')).toBe('UnknownFramework');
    });
});

describe('Gap Analysis', () => {
    const roleSkills: RoleSkill[] = [
        { id: '1', role_id: 'r1', skill: 'React', importance: 3 }, // Essential
        { id: '2', role_id: 'r1', skill: 'Node.js', importance: 2 }, // Important
        { id: '3', role_id: 'r1', skill: 'Python', importance: 1 }, // Nice to have
    ];

    it('identifies missing skills', () => {
        const userSkills: UserSkill[] = [];
        const result = analyzeGaps(roleSkills, userSkills);

        expect(result).toHaveLength(3);
        expect(result.find(r => r.skill === 'React')?.status).toBe('missing');
        expect(result.find(r => r.skill === 'Node.js')?.status).toBe('missing');
    });

    it('identifies matched skills', () => {
        const userSkills: UserSkill[] = [
            { id: 'u1', skill: 'React', proficiency: 3 }
        ];
        const result = analyzeGaps(roleSkills, userSkills);

        expect(result.find(r => r.skill === 'React')?.status).toBe('matched');
    });

    it('identifies partial matches (low proficiency)', () => {
        const userSkills: UserSkill[] = [
            { id: 'u1', skill: 'React', proficiency: 1 } // Required 3
        ];
        const result = analyzeGaps(roleSkills, userSkills);

        expect(result.find(r => r.skill === 'React')?.status).toBe('partial');
    });

    it('handles normalized matching', () => {
        const userSkills: UserSkill[] = [
            { id: 'u1', skill: 'reactjs', proficiency: 3 } // Should match React
        ];
        const result = analyzeGaps(roleSkills, userSkills);

        expect(result.find(r => r.skill === 'React')?.status).toBe('matched');
    });
});
