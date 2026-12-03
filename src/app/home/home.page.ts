import { Component, ChangeDetectorRef } from '@angular/core';
import { PokemonService } from '../services/pokemon';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  pokemon: any = null;
  pesoKg: number = 0;
  carregando: boolean = false;
  erro: string = '';

  constructor(
    private pokemonService: PokemonService,
    private cdr: ChangeDetectorRef
  ) {}

  buscarPokemon() {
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
        console.error('Erro ao buscar Pokémon:', err);
        this.erro = 'Não foi possível carregar o Pokémon. Verifique sua conexão e tente novamente.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }
}