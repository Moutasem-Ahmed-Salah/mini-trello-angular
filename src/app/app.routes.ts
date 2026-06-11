import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { BoardsComponent } from './pages/boards/boards.component';
import { StarredComponent } from './pages/starred/starred.component';
import { RecentComponent } from './pages/recent/recent.component';
import { TeamComponent } from './pages/team/team.component';
import { SettingsComponent } from './pages/settings/settings.component';

/**
 * App Routes Configuration
 *
 * This defines all the routes for your application.
 * Similar to React Router's <Routes> component.
 */
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'boards', component: BoardsComponent },
  { path: 'starred', component: StarredComponent },
  { path: 'recent', component: RecentComponent },
  { path: 'team', component: TeamComponent },
  { path: 'settings', component: SettingsComponent },
];
