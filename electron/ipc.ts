import { ipcMain } from 'electron';
import * as db from './db';
import { llmService } from './llm';

export function registerIPC() {
    ipcMain.handle('db:get-roles', () => {
        return db.getAllRoles();
    });

    ipcMain.handle('db:get-role-skills', (_, roleId: string) => {
        return db.getRoleSkills(roleId);
    });

    ipcMain.handle('db:add-user-skill', (_, { skill, proficiency }: { skill: string; proficiency: number }) => {
        return db.addUserSkill(skill, proficiency);
    });

    ipcMain.handle('db:get-user-skills', () => {
        return db.getUserSkills();
    });

    ipcMain.handle('db:clear-user-skills', () => {
        return db.clearUserSkills();
    });

    ipcMain.handle('llm:check-connection', async (_, { url }) => {
        llmService.setConfig(url, 'llama3');
        return await llmService.checkConnection();
    });

    ipcMain.handle('llm:generate', async (_, { prompt, model, url }) => {
        llmService.setConfig(url, model);
        return await llmService.generate(prompt);
    });
}
