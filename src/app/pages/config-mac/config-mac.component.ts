import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../directives/lightbox.directive';

@Component({
    selector: 'app-config-mac',
    standalone: true,
    imports: [CommonModule, RouterLink, LightboxDirective],
    templateUrl: './config-mac.component.html',
    styleUrl: './config-mac.component.scss'
})
export class ConfigMacComponent { }
