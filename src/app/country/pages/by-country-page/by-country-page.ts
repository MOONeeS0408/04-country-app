import { Component, inject, resource, signal } from '@angular/core';
import { CountrySearchList } from '../../components/country-search-list/country-search-list';
import { firstValueFrom, of } from 'rxjs';
import { CountryService } from '../../services/country.service';
import { CountryList } from '../../components/country-list/country-list';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-by-country-page',
  imports: [CountrySearchList, CountryList],
  templateUrl: './by-country-page.html',
})
export class ByCountryPage {
  countryService = inject(CountryService);

  query = signal('');

  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      if (!params.query) return of([]);
      return this.countryService.searchByCountry(params.query);
    },
  });
}
