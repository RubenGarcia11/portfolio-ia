import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { SkillPageComponent } from './pages/skill-page/skill-page.component';
import { ConfigJetsonComponent } from './pages/config-jetson/config-jetson.component';
import { ConfigRaspberryComponent } from './pages/config-raspberry/config-raspberry.component';
import { ConfigMacComponent } from './pages/config-mac/config-mac.component';
import { ComparativaIasComponent } from './pages/comparativa-ias/comparativa-ias.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'config-jetson', component: ConfigJetsonComponent },
    { path: 'config-raspberry', component: ConfigRaspberryComponent },
    { path: 'config-mac', component: ConfigMacComponent },
    { path: 'comparativa-ias', component: ComparativaIasComponent },
    { path: ':skillId', component: SkillPageComponent }
];
