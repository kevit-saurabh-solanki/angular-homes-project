import { Component, Input } from "@angular/core";
import { HousingLocation } from "../housinglocation";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-housing-location',
  standalone: true,
  template: `
  <section class="listing">
    <img class="listing-photo" [src]="houseLocation.photo" alt="Exterior photo of {{houseLocation.name}}">
    <h2 class="listing-heading">{{ houseLocation.name }}</h2>
    <p class="listing-location">{{ houseLocation.city}}, {{houseLocation.state }}</p>
    <a [routerLink]="['/details', houseLocation.id]">Learn More</a>
  </section>
  `,
  styleUrl: './housingLocation.component.css',
  imports: [RouterLink],
})

export class HousingLocationComponent {
  @Input() houseLocation!: HousingLocation;
}