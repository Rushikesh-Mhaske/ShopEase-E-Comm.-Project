import '@angular/localize/init';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap/dist/css/bootstrap.min.css';

import 'zone.js';
  import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { App } from './app/app';
import { routes } from './app/app.routes';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';


bootstrapApplication(App, {
  providers: [provideRouter(routes),
     provideHttpClient(withInterceptorsFromDi())

  ],
}).catch(err => console.error(err));
