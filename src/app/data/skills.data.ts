import { Skill } from './skill.model';

export const SKILLS_DATA: Skill[] = [
  // Nivel 1 - Fundamentos
  {
    id: 'fundamentos-ia',
    title: 'Fundamentos de la IA',
    description: 'Conceptos básicos de inteligencia artificial, historia y aplicaciones',
    level: 1,
    position: { row: 0, col: 1 },
    prerequisites: [],
    completed: true,
    icon: '🧠',
    route: '/fundamentos-ia'
  },

  // Nivel 2 - Configuraciones
  {
    id: 'config-jetson',
    title: 'Configuración Jetson Nano',
    description: 'Configuración inicial de NVIDIA Jetson Nano para proyectos de IA',
    level: 2,
    position: { row: 1, col: 0 },
    prerequisites: ['fundamentos-ia'],
    completed: false,
    icon: '🟢',
    route: '/config-jetson'
  },
  {
    id: 'config-raspberry',
    title: 'Configuración Raspberry Pi',
    description: 'Configuración inicial de Raspberry Pi para aplicaciones de IA',
    level: 2,
    position: { row: 1, col: 1 },
    prerequisites: ['fundamentos-ia'],
    completed: false,
    icon: '🍓',
    route: '/config-raspberry'
  },
  {
    id: 'config-mac',
    title: 'Configuración Mac Mini',
    description: 'Configuración inicial de Mac Mini para desarrollo de IA',
    level: 2,
    position: { row: 1, col: 2 },
    prerequisites: ['fundamentos-ia'],
    completed: false,
    icon: '🍎',
    route: '/config-mac'
  },

  // Nivel 3 - Comparativa
  {
    id: 'comparativa-ias',
    title: 'Comparativa de IAs en Local',
    description: 'Benchmarking de modelos de lenguaje en Mac Mini M4',
    level: 3,
    position: { row: 2, col: 2 },
    prerequisites: ['config-mac'],
    completed: false,
    icon: '📊',
    route: '/comparativa-ias'
  }
];
