import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Skill } from '../../data/skill.model';

@Component({
    selector: 'app-skill-node',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './skill-node.component.html',
    styleUrl: './skill-node.component.scss'
})
export class SkillNodeComponent {
    @Input({ required: true }) skill!: Skill;
    @Input() isAvailable: boolean = true;

    showTooltip = false;

    constructor(private router: Router) { }

    navigateToSkill() {
        this.router.navigate([this.skill.id]);
    }
}
