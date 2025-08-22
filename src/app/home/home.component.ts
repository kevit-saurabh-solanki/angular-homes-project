import { Component, inject } from '@angular/core';
import { HousingLocationComponent } from '../houseLocation/housingLocation.component';
import { HousingLocation } from '../housinglocation';
import { NgForOf } from "@angular/common";
import { HousingService } from '../housing.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HousingLocationComponent, NgForOf],
  template: `
  <section>
    <form>
      <input type="text" placeholder="Filter by city" #filter>
      <button class="primary" type="button" (click)="filterSearch(filter.value)">Search</button>
    </form>
  </section>
  <section class="results">
    <app-housing-location *ngFor="let housingLocation of filteredHousingLocation" [houseLocation]="housingLocation">"></app-housing-location>
  </section>
`,
  styleUrl: './home.component.css'
})
export class HomeComponent {
  housingLocationList: HousingLocation[] = [];
  housingService: HousingService = inject(HousingService);
  filteredHousingLocation: HousingLocation[] = [];

  constructor() {
    this.housingService.getAllHousingLocation().then((housingLocation) => {
      this.housingLocationList = housingLocation;
      this.filteredHousingLocation = this.housingLocationList;
    });
  }

  filterSearch(text: string) {
    if (!text) {
      this.filteredHousingLocation = this.housingLocationList;
      return;
    }
    else {
      this.filteredHousingLocation = this.housingLocationList.filter(houses => {
        return houses?.city.toLowerCase().includes(text?.toLowerCase());
      })
    }
  }
}
