import { Component, computed, signal, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillNodeComponent } from '../skill-node/skill-node.component';
import { SKILLS_DATA } from '../../data/skills.data';
import { Skill } from '../../data/skill.model';

interface Connection {
    from: Skill;
    to: Skill;
}

@Component({
    selector: 'app-skill-tree',
    standalone: true,
    imports: [CommonModule, SkillNodeComponent],
    templateUrl: './skill-tree.component.html',
    styleUrl: './skill-tree.component.scss'
})
export class SkillTreeComponent implements AfterViewInit {
    @ViewChild('treeContainer') treeContainer!: ElementRef;

    skills = signal<Skill[]>(SKILLS_DATA);
    connections = signal<Connection[]>([]);
    svgPaths = signal<string[]>([]);

    // Agrupar skills por nivel
    skillsByLevel = computed(() => {
        const grouped: { [level: number]: Skill[] } = {};
        this.skills().forEach(skill => {
            if (!grouped[skill.level]) {
                grouped[skill.level] = [];
            }
            grouped[skill.level].push(skill);
        });
        return grouped;
    });

    levels = computed(() => Object.keys(this.skillsByLevel()).map(Number).sort((a, b) => a - b));

    ngAfterViewInit() {
        setTimeout(() => this.calculateConnections(), 100);
    }

    isSkillAvailable(skill: Skill): boolean {
        if (skill.completed) return true;
        if (skill.prerequisites.length === 0) return true;

        return skill.prerequisites.every(prereqId => {
            const prereq = this.skills().find(s => s.id === prereqId);
            return prereq?.completed;
        });
    }

    calculateConnections() {
        const container = this.treeContainer?.nativeElement;
        if (!container) return;

        const paths: string[] = [];
        const skills = this.skills();

        skills.forEach(skill => {
            skill.prerequisites.forEach(prereqId => {
                const fromNode = container.querySelector(`[data-skill-id="${prereqId}"]`);
                const toNode = container.querySelector(`[data-skill-id="${skill.id}"]`);

                if (fromNode && toNode) {
                    const fromRect = fromNode.getBoundingClientRect();
                    const toRect = toNode.getBoundingClientRect();
                    const containerRect = container.getBoundingClientRect();

                    const x1 = fromRect.left + fromRect.width / 2 - containerRect.left;
                    const y1 = fromRect.bottom - containerRect.top;
                    const x2 = toRect.left + toRect.width / 2 - containerRect.left;
                    const y2 = toRect.top - containerRect.top;

                    const midY = (y1 + y2) / 2;
                    const path = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
                    paths.push(path);
                }
            });
        });

        this.svgPaths.set(paths);
    }
}
