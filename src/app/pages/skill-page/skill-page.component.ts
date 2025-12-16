import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SKILLS_DATA } from '../../data/skills.data';
import { Skill } from '../../data/skill.model';

@Component({
    selector: 'app-skill-page',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './skill-page.component.html',
    styleUrl: './skill-page.component.scss'
})
export class SkillPageComponent implements OnInit {
    skill = signal<Skill | null>(null);

    prerequisites = computed(() => {
        const currentSkill = this.skill();
        if (!currentSkill) return [];
        return SKILLS_DATA.filter(s => currentSkill.prerequisites.includes(s.id));
    });

    nextSkills = computed(() => {
        const currentSkill = this.skill();
        if (!currentSkill) return [];
        return SKILLS_DATA.filter(s => s.prerequisites.includes(currentSkill.id));
    });

    constructor(private route: ActivatedRoute) { }

    ngOnInit() {
        this.route.params.subscribe(params => {
            const skillId = params['skillId'];
            const foundSkill = SKILLS_DATA.find(s => s.id === skillId);
            this.skill.set(foundSkill || null);
        });
    }
}
