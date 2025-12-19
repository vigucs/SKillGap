export const normalizeSkill = (skill: string): string => {
    const s = skill.toLowerCase().trim();

    // Map common variations to standard terms
    const mappings: Record<string, string> = {
        'js': 'JavaScript',
        'javascript': 'JavaScript',
        'ts': 'TypeScript',
        'typescript': 'TypeScript',
        'py': 'Python',
        'python': 'Python',
        'reactjs': 'React',
        'react.js': 'React',
        'react': 'React',
        'node': 'Node.js',
        'nodejs': 'Node.js',
        'node.js': 'Node.js',
        'c++': 'C++',
        'cpp': 'C++',
        'c#': 'C#',
        'csharp': 'C#',
        'dotnet': '.NET',
        '.net': '.NET',
        'ml': 'Machine Learning',
        'machine learning': 'Machine Learning',
        'ai': 'Artificial Intelligence',
        'sql': 'SQL',
        'postgres': 'PostgreSQL',
        'postgresql': 'PostgreSQL',
    };

    return mappings[s] || skill.trim(); // Return mapped value or original capitalized properly if possible?
    // For now, just return mapped or original (maybe Capitalize first letter?)
};
