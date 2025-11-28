import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DragonBallService {

  private url = 'https://dragonball-api.com/api/characters';

  constructor(private http: HttpClient) {}

  getPersonajes(page: number = 1) {
    return this.http.get<any>(`${this.url}?page=${page}&limit=10`);
  }

  getPersonaje(id: number | string) {
    return this.http.get<any>(`${this.url}/${id}`);
  }

  getByUrl(url: string) {
    return this.http.get<any>(url);
  }
}
