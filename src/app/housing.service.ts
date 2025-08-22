import { Injectable } from '@angular/core';
import { HousingLocation } from './housinglocation';

@Injectable({
  providedIn: 'root'
})
export class HousingService {

  url = 'http://localhost:3000/locations'

  constructor() { }

  async getAllHousingLocation(): Promise<HousingLocation[]> {
    const housingLocationList = await fetch(`${this.url}`);
    return housingLocationList.json();
  }

  async getHousingLocationById(houseId: number): Promise<HousingLocation | undefined> {   
    const foundHouse = await fetch(`${this.url}/${houseId}`);
    return foundHouse.json();
  }

  submitApplication(firstname: string, lastname: string, email: string) {
    console.log(`Form recieved \n firstname: ${firstname} \n lastname: ${lastname} \n email: ${email}`);
  }
}
