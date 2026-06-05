import { Component, input, output } from '@angular/core';

@Component({
  selector: 'country-search-list',
  imports: [],
  templateUrl: './country-search-list.html',
})
export class CountrySearchList {
  value = output<string>();

  placeholder = input('Buscar');
}
