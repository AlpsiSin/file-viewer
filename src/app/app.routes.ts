import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    title: 'Viewer',
    path: 'viewer/view/:id',
    loadComponent: () => import('./viewer/app-viewer.component')
      .then(c => c.AppViewerComponent),
  },
  {
    path: '**',
    redirectTo: 'viewer/view/1',
  }
];
