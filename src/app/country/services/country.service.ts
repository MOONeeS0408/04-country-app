import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountryResponse } from '../interfaces/rest-countries.interface';
import { catchError, delay, map, Observable, throwError } from 'rxjs';
import { CountryMapper } from '../mappers/country.mapper';
import { Country } from '../interfaces/country.interface';

const api_url = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  private http = inject(HttpClient);

  searchByCapital(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    return this.http.get<RESTCountryResponse[]>(`${api_url}/capital/${query}`).pipe(
      map((resp) => CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      delay(3000),
      catchError((error) => {
        console.log('Error fetching', error);
        return throwError(() => new Error(`No se puedo obtener paises con esa query: ${query}`));
      }),
    );
  }

  searchByCountry(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    return this.http.get<RESTCountryResponse[]>(`${api_url}/name/${query}`).pipe(
      map((resp) => CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      delay(3000),
      catchError((error) => {
        console.log('Error fetching', error);
        return throwError(() => new Error(`No se puedo obtener paises con esa query: ${query}`));
      }),
    );
  }

  searchCountrybyCode(code: string) {
    return this.http.get<RESTCountryResponse[]>(`${api_url}/alpha/${code}`).pipe(
      map((resp) => CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      map((countries) => countries.at(0)),
      delay(3000),
      catchError((error) => {
        console.log('Error fetching', error);
        return throwError(() => new Error(`No se puedo obtener paises con esa query: ${code}`));
      }),
    );
  }
}
