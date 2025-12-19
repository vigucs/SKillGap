import { create } from 'zustand';
import { Role, RoleSkill, UserSkill } from '../types';

interface AppState {
    roles: Role[];
    selectedRole: Role | null;
    roleSkills: RoleSkill[];
    userSkills: UserSkill[];
    loading: boolean;

    fetchRoles: () => Promise<void>;
    selectRole: (role: Role) => Promise<void>;
    fetchUserSkills: () => Promise<void>;
    addUserSkill: (skill: string, proficiency: number) => Promise<void>;
}

export const useStore = create<AppState>((set, get) => ({
    roles: [],
    selectedRole: null,
    roleSkills: [],
    userSkills: [],
    loading: false,

    fetchRoles: async () => {
        set({ loading: true });
        try {
            const roles = await window.ipcRenderer.invoke<Role[]>('db:get-roles');
            set({ roles });
        } catch (err) {
            console.error('Failed to fetch roles', err);
        } finally {
            set({ loading: false });
        }
    },

    selectRole: async (role) => {
        set({ selectedRole: role, loading: true });
        try {
            const roleSkills = await window.ipcRenderer.invoke<RoleSkill[]>('db:get-role-skills', role.id);
            set({ roleSkills });
        } catch (err) {
            console.error('Failed to fetch role skills', err);
        } finally {
            set({ loading: false });
        }
    },

    fetchUserSkills: async () => {
        try {
            const userSkills = await window.ipcRenderer.invoke<UserSkill[]>('db:get-user-skills');
            set({ userSkills });
        } catch (err) {
            console.error(err);
        }
    },

    addUserSkill: async (skill, proficiency) => {
        try {
            await window.ipcRenderer.invoke('db:add-user-skill', { skill, proficiency });
            get().fetchUserSkills();
        } catch (err) {
            console.error(err);
        }
    }
}));
