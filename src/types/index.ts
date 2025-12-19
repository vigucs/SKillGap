export interface Role {
    id: string;
    name: string;
    description: string;
}

export interface RoleSkill {
    id: string;
    role_id: string;
    skill: string;
    importance: number;
}

export interface UserSkill {
    id: string;
    skill: string;
    proficiency: number;
}
