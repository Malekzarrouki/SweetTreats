import { bootstrapApplication } from '@angular/platform-browser';
import {
  RouteReuseStrategy,
  provideRouter,
  withComponentInputBinding,
  withPreloading,
  PreloadAllModules,
} from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { SweetPresenter } from './app/presenter/sweet-presenter';
import { SweetPresenterImpl } from './app/presenter/sweet-presenter-impl';
import { SweetRepository } from './app/repository/sweet-repository';
import { SweetRepositoryDummyImpl } from './app/repository/sweet-repository-dummy-impl';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: SweetRepository, useClass: SweetRepositoryDummyImpl },
    { provide: SweetPresenter, useClass: SweetPresenterImpl },
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules), withComponentInputBinding()),
  ],
});