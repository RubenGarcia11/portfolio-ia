import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../directives/lightbox.directive';

@Component({
    selector: 'app-config-raspberry',
    standalone: true,
    imports: [CommonModule, RouterLink, LightboxDirective],
    templateUrl: './config-raspberry.component.html',
    styleUrl: './config-raspberry.component.scss'
})
export class ConfigRaspberryComponent { }
