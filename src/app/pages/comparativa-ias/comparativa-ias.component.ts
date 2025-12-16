import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../directives/lightbox.directive';

@Component({
    selector: 'app-comparativa-ias',
    standalone: true,
    imports: [CommonModule, RouterLink, LightboxDirective],
    templateUrl: './comparativa-ias.component.html',
    styleUrl: './comparativa-ias.component.scss'
})
export class ComparativaIasComponent { }
