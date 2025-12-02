import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { HomePageRoutingModule } from './home-routing.module';
import { HomePage } from './home.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,        // necesario para ngModel
    IonicModule,        // necesario para ion-button, ion-input, etc.
    HomePageRoutingModule
  ],
  declarations: [HomePage]   // <-- AQUÍ YA NO DARÁ ERROR
})
export class HomePageModule {}

