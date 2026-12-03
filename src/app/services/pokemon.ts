import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private baseUrl = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private http: HttpClient) {}

  sortearId(): number {
    return Math.floor(Math.random() * 100) + 1;
  }

  buscarPokemonAleatorio(): Observable<any> {
    const idSorteado = this.sortearId();
    return this.http.get<any>(`${this.baseUrl}/${idSorteado}`);
  }
}