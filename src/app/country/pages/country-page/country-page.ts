import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { CountryService } from '../../services/country.service';
import { NotFound } from '../../../shared/components/not-found/not-found';
import { CountryInformation } from './country-information/country-information';

@Component({
  selector: 'app-country-page',
  imports: [NotFound, CountryInformation],
  templateUrl: './country-page.html',
})
export class CountryPage {
  CountryService = inject(CountryService);
  countryCode = inject(ActivatedRoute).snapshot.params['code'];
  // countryCode = inject(ActivatedRoute).snapshot.paramMap.get('code');

  countryResourse = rxResource({
    params: () => ({ code: this.countryCode }),
    stream: ({ params }) => {
      return this.CountryService.searchCountrybyCode(params.code);
    },
  });
}
