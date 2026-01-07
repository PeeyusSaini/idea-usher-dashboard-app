import { ApplicationConfig } from '@angular/core';
import { routes } from './app.routes';
import { provideRouter } from '@angular/router';
import { loaderInterceptor } from './core/interceptors/loader.interceptor';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
     provideHttpClient(
      withInterceptors([loaderInterceptor])
    )
  ]
};
