import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { JwtModule } from '@auth0/angular-jwt';
import { environment } from '../environments/environment';

const API_URL = environment.API_URL;

function getAllowedDomains(): string[] {

  if (!API_URL || API_URL.startsWith('/')) {
    return [];
  }

  try {
    return [new URL(API_URL).host];
  } catch {
    return [];
  }
}

function getDisallowedRoutes(): string[] {
  if (!API_URL) {
    return [];
  }

  return [`${API_URL}/auth/login`, `${API_URL}/auth/register`];
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(), // required animations providers
    provideToastr(), // Toastr providers

    importProvidersFrom(
      JwtModule.forRoot({
        config:{
          headerName:"Authorization",
          allowedDomains:getAllowedDomains(),
          tokenGetter:(()=> localStorage.getItem("Authorization")),
          disallowedRoutes:getDisallowedRoutes()
        }
      })
    ),

    provideHttpClient(withInterceptorsFromDi())

  ]
};
