import { net } from 'electron';

export class LLMService {
    private baseUrl: string = 'http://localhost:11434';
    private model: string = 'llama3';

    constructor() { }

    setConfig(url: string, model: string) {
        this.baseUrl = url;
        this.model = model;
    }

    async checkConnection(): Promise<boolean> {
        return new Promise((resolve) => {
            const request = net.request(`${this.baseUrl}/api/tags`);
            request.on('response', (response) => {
                resolve(response.statusCode === 200);
            });
            request.on('error', () => {
                resolve(false);
            });
            request.end();
        });
    }

    async generate(prompt: string): Promise<string> {
        return new Promise((resolve, reject) => {
            const request = net.request({
                method: 'POST',
                url: `${this.baseUrl}/api/generate`,
            });

            request.setHeader('Content-Type', 'application/json');

            const body = JSON.stringify({
                model: this.model,
                prompt: prompt,
                stream: false,
            });

            let data = '';

            request.on('response', (response) => {
                if (response.statusCode !== 200) {
                    reject(new Error(`Ollama API returned ${response.statusCode}`));
                    return;
                }

                response.on('data', (chunk) => {
                    data += chunk.toString();
                });

                response.on('end', () => {
                    try {
                        const json = JSON.parse(data);
                        resolve(json.response);
                    } catch (e) {
                        reject(new Error('Failed to parse Ollama response'));
                    }
                });
            });

            request.on('error', (error) => {
                reject(error);
            });

            request.write(body);
            request.end();
        });
    }
}

export const llmService = new LLMService();
