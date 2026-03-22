import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Country, CountryVote, VoteRequest } from '../models/country';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  addVote(vote: VoteRequest): Observable<string> {
    return this.http.post(`${environment.apiUrl}/add-vote`, vote, { responseType: 'text' });
  }

  getTopCountries(top: number = 10) {
    return this.http.get<CountryVote[]>(`${environment.apiUrl}/get-top-countries?top=${top}`);
  }

  getAllCountries() {
    return this.http.get<Country[]>(`${environment.apiUrl}/available-countries`);
  }
}
