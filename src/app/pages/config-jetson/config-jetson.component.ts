import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LightboxDirective } from '../../directives/lightbox.directive';

@Component({
    selector: 'app-config-jetson',
    standalone: true,
    imports: [CommonModule, RouterLink, LightboxDirective],
    templateUrl: './config-jetson.component.html',
    styleUrl: './config-jetson.component.scss'
})
export class ConfigJetsonComponent { }
