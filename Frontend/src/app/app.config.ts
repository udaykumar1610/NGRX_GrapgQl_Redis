import {
  ApplicationConfig,
  provideZoneChangeDetection,
  isDevMode,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideState, provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { counterReducer } from './states/counter/counter.reducer';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { productReducer } from './states/products/product.reducer';
import { ProductEffects } from './states/products/product.effects';
import { studentReducer } from './states/students/student.reducer';
import { StudentEffects } from './states/students/student.effects';
import { employeeReducer } from './states/Employee/employee.reducer';
import { EmployeeEffects } from './states/Employee/employee.effects';
import { gqlProductReducer } from './states/gqlProducts/gqlProduct.reducer';
import { GqlProductEffects } from './states/gqlProducts/gqlProduct.effects';
import { provideAnimations } from '@angular/platform-browser/animations';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideStore(),
    provideState({name:'counter',reducer:counterReducer}),
    provideState({name:'products',reducer:productReducer}),
    provideState({name:'students',reducer:studentReducer}),
    provideState({name:'employees',reducer:employeeReducer}),
    provideState({name:'gqlProducts',reducer:gqlProductReducer}),
    provideEffects(ProductEffects),
    provideEffects(StudentEffects),
    provideEffects(EmployeeEffects),
    provideEffects(GqlProductEffects),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
    provideHttpClient(withFetch()),
     provideAnimations(),    
  ],
};
