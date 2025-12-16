export interface Skill {
    id: string;
    title: string;
    description: string;
    level: number;
    position: { row: number; col: number };
    prerequisites: string[];
    completed: boolean;
    icon: string;
    route: string;
}
