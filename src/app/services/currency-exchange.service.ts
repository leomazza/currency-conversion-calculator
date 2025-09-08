import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../environments/environment';
import { Currency, ExchangeRate } from '../models/currency-exchange.model';

@Injectable({
  providedIn: 'root',
})
export class CurrencyExchangeService {
  private http = inject(HttpClient);

  private readonly apiRoot = 'https://api.currencybeacon.com/v1';
  private readonly apiKey = '?api_key=' + environment.apiKey;

  getCurrencies() {
    return this.http
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .get<any>(this.apiRoot + '/currencies' + this.apiKey, { params: { type: 'fiat' } })
      .pipe(map((response) => response.response as Currency[]));
  }

  convert(from: string, to: string, amount: number) {
    return this.http
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .get<any>(this.apiRoot + '/convert' + this.apiKey, { params: { from, to, amount } })
      .pipe(map((response) => response.response as ExchangeRate));
  }
}
