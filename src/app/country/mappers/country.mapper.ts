import { count } from 'rxjs';
import type { Country } from '../interfaces/country.interface';
import type { RESTCountryResponse } from '../interfaces/rest-countries.interface';

export class CountryMapper {
  static mapRestCountryToCountry(restCountry: RESTCountryResponse): Country {
    return {
      cca2: restCountry.cca2,
      flag: restCountry.flag,
      flagsvg: restCountry.flags.svg,
      name: restCountry.translations['spa'].common ?? 'No Spanish Name',
      capital: restCountry.capital.join(','),
      population: restCountry.population,
      region: restCountry.region,
      subregion: restCountry.subregion,
    };
  }

  static mapRestCountryArrayToCountryArray(countries: RESTCountryResponse[]): Country[] {
    return countries.map(this.mapRestCountryToCountry);
  }
}
