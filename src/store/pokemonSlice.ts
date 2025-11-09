import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { PokemonListItem, PokemonDetails, PokemonListResponse } from '../types/pokemon';

interface PokemonState {
  list: PokemonListItem[];
  selectedPokemon: PokemonDetails | null;
  loading: boolean;
  error: string | null;
  nextUrl: string | null;
  previousUrl: string | null;
  count: number;
}

const initialState: PokemonState = {
  list: [],
  selectedPokemon: null,
  loading: false,
  error: null,
  nextUrl: null,
  previousUrl: null,
  count: 0,
};

export const fetchPokemonList = createAsyncThunk(
  'pokemon/fetchList',
  async (url: string = 'https://pokeapi.co/api/v2/pokemon?limit=20&offset=0') => {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch Pokémon list');
    }
    const data: PokemonListResponse = await response.json();
    return data;
  }
);

export const fetchPokemonDetails = createAsyncThunk(
  'pokemon/fetchDetails',
  async (name: string) => {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    if (!response.ok) {
      throw new Error('Failed to fetch Pokémon details');
    }
    const data: PokemonDetails = await response.json();
    return data;
  }
);

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState,
  reducers: {
    clearSelectedPokemon: (state) => {
      state.selectedPokemon = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch list
      .addCase(fetchPokemonList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPokemonList.fulfilled, (state, action: PayloadAction<PokemonListResponse>) => {
        state.loading = false;
        state.list = action.payload.results;
        state.nextUrl = action.payload.next;
        state.previousUrl = action.payload.previous;
        state.count = action.payload.count;
      })
      .addCase(fetchPokemonList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch Pokémon list';
      })
      // Fetch details
      .addCase(fetchPokemonDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPokemonDetails.fulfilled, (state, action: PayloadAction<PokemonDetails>) => {
        state.loading = false;
        state.selectedPokemon = action.payload;
      })
      .addCase(fetchPokemonDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch Pokémon details';
      });
  },
});

export const { clearSelectedPokemon } = pokemonSlice.actions;
export default pokemonSlice.reducer;

