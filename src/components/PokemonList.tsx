import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchPokemonList } from '../store/pokemonSlice';
import PokemonCard from './PokemonCard';
import LoadingSpinner from './LoadingSpinner';

const PokemonList = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { list, loading, error, nextUrl, previousUrl } = useAppSelector(
    (state) => state.pokemon
  );

  useEffect(() => {
    dispatch(fetchPokemonList('https://pokeapi.co/api/v2/pokemon?limit=20&offset=0'));
  }, [dispatch]);

  const handleNext = () => {
    if (nextUrl) {
      dispatch(fetchPokemonList(nextUrl));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevious = () => {
    if (previousUrl) {
      dispatch(fetchPokemonList(previousUrl));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (loading && list.length === 0) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg max-w-md mx-auto">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Heading Section - Properly positioned below fixed header */}
      <div className="mb-8 md:mb-12 text-center md:text-left">
        <div className="inline-block mb-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-3">
            Pokémon Collection
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mx-auto md:mx-0"></div>
        </div>
        <p className="text-gray-600 text-base md:text-lg lg:text-xl mt-4 max-w-2xl">
          Discover and explore an extensive collection of Pokémon. Browse through generations of these amazing creatures.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8">
        {list.map((pokemon, index) => (
          <div
            key={pokemon.name}
            style={{ animationDelay: `${index * 0.05}s` }}
            className="animate-fade-in"
          >
            <PokemonCard
              pokemon={pokemon}
              onClick={() => navigate(`/pokemon/${pokemon.name}`)}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-center items-center space-x-4 mt-12 md:mt-16">
        <button
          onClick={handlePrevious}
          disabled={!previousUrl || loading}
          className="group px-8 py-3 bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-xl font-semibold hover:from-gray-600 hover:to-gray-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Previous</span>
        </button>
        <button
          onClick={handleNext}
          disabled={!nextUrl || loading}
          className="group px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none flex items-center space-x-2"
        >
          <span>Next</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {loading && list.length > 0 && (
        <div className="flex justify-center mt-8">
          <LoadingSpinner />
        </div>
      )}
    </div>
  );
};

export default PokemonList;

