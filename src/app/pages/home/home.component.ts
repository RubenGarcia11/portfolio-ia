import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { SkillTreeComponent } from '../../components/skill-tree/skill-tree.component';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [HeroComponent, SkillTreeComponent],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss'
})
export class HomeComponent { }
