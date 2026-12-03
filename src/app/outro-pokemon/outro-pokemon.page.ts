import { Component, ChangeDetectorRef } from '@angular/core';
import { PokemonService } from '../services/pokemon';

@Component({
  selector: 'app-outro-pokemon',
  templateUrl: './outro-pokemon.page.html',
  styleUrls: ['./outro-pokemon.page.scss'],
  standalone: false,
})
export class OutroPokemonPage {
  pokemon: any = null;
  pesoKg: number = 0;
  carregando: boolean = false;
  erro: string = '';

  constructor(
    private pokemonService: PokemonService,
    private cdr: ChangeDetectorRef
  ) {}

  buscarOutroPokemon() {
    this.carregando = true;
    this.erro = '';
    this.pokemon = null;

    this.pokemonService.buscarPokemonAleatorio().subscribe({
      next: (dados) => {
        this.pokemon = dados;
        this.pesoKg = dados.weight / 10;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erro ao buscar outro Pokémon:', err);
        this.erro = 'Falha ao consultar a PokéAPI. Tente novamente.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }
}