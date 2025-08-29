// Import angular router modules
import { ModuleWithProviders } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// Import components
import { AboutComponent } from './components/about/about.component';
import { HomeComponent } from './components/home/home.component';
import { ExternoComponent  } from "./components/externo/externo.component";

// Array of routes I create an array that contains all the routes
//path is the name of the page, the route this path: '' would be empty, that is, the first route that is loaded 
//component: goes to the component that I want to be loaded
const appRoutes: Routes = [
    { path: 'home', component: HomeComponent },
    {path: 'about', component: AboutComponent},
    {path: 'externo', component: ExternoComponent},
];

// Export the router module
//then you have to import everything to app.module.ts
//so that route services work internally
export const appRoutingProviders: any[] = [];
//here we load the array of routes appRoutes
export const routing: ModuleWithProviders<any> = RouterModule.forRoot(appRoutes);