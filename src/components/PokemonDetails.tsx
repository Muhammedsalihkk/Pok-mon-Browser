import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchPokemonDetails, clearSelectedPokemon } from '../store/pokemonSlice';
import LoadingSpinner from './LoadingSpinner';

const PokemonDetails = () => {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedPokemon, loading, error } = useAppSelector(
    (state) => state.pokemon
  );

  useEffect(() => {
    if (name) {
      dispatch(fetchPokemonDetails(name));
    }
    return () => {
      dispatch(clearSelectedPokemon());
    };
  }, [name, dispatch]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !selectedPokemon) {
    return (
      <div className="max-w-2xl mx-auto animate-fade-in">
        <div className="bg-gradient-to-r  from-red-50 to-orange-50 border-2 border-red-300 text-red-800 px-6 py-4 rounded-2xl shadow-lg">
          <p className="font-bold text-xl mb-2">Error</p>
          <p className="text-red-700">{error || 'Pokémon not found'}</p>
        </div>
        <button
          onClick={() => navigate('/')}
          className="mt-6 px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Back to List
        </button>
      </div>
    );
  }

  const getTypeColor = (type: string): { bg: string; text: string; border: string } => {
    const colors: { [key: string]: { bg: string; text: string; border: string } } = {
      normal: { bg: 'bg-gradient-to-r from-gray-400 to-gray-500', text: 'text-white', border: 'border-gray-400' },
      fire: { bg: 'bg-gradient-to-r from-red-500 to-orange-500', text: 'text-white', border: 'border-red-500' },
      water: { bg: 'bg-gradient-to-r from-blue-500 to-cyan-500', text: 'text-white', border: 'border-blue-500' },
      electric: { bg: 'bg-gradient-to-r from-yellow-400 to-yellow-500', text: 'text-gray-900', border: 'border-yellow-400' },
      grass: { bg: 'bg-gradient-to-r from-green-500 to-emerald-500', text: 'text-white', border: 'border-green-500' },
      ice: { bg: 'bg-gradient-to-r from-blue-300 to-cyan-300', text: 'text-gray-900', border: 'border-blue-300' },
      fighting: { bg: 'bg-gradient-to-r from-red-700 to-red-800', text: 'text-white', border: 'border-red-700' },
      poison: { bg: 'bg-gradient-to-r from-purple-500 to-pink-500', text: 'text-white', border: 'border-purple-500' },
      ground: { bg: 'bg-gradient-to-r from-yellow-600 to-amber-600', text: 'text-white', border: 'border-yellow-600' },
      flying: { bg: 'bg-gradient-to-r from-indigo-400 to-purple-400', text: 'text-white', border: 'border-indigo-400' },
      psychic: { bg: 'bg-gradient-to-r from-pink-500 to-rose-500', text: 'text-white', border: 'border-pink-500' },
      bug: { bg: 'bg-gradient-to-r from-green-400 to-lime-400', text: 'text-white', border: 'border-green-400' },
      rock: { bg: 'bg-gradient-to-r from-yellow-800 to-amber-800', text: 'text-white', border: 'border-yellow-800' },
      ghost: { bg: 'bg-gradient-to-r from-purple-700 to-indigo-700', text: 'text-white', border: 'border-purple-700' },
      dragon: { bg: 'bg-gradient-to-r from-indigo-700 to-purple-700', text: 'text-white', border: 'border-indigo-700' },
      dark: { bg: 'bg-gradient-to-r from-gray-800 to-gray-900', text: 'text-white', border: 'border-gray-800' },
      steel: { bg: 'bg-gradient-to-r from-gray-500 to-slate-500', text: 'text-white', border: 'border-gray-500' },
      fairy: { bg: 'bg-gradient-to-r from-pink-300 to-rose-300', text: 'text-gray-900', border: 'border-pink-300' },
    };
    return colors[type] || { bg: 'bg-gradient-to-r from-gray-400 to-gray-500', text: 'text-white', border: 'border-gray-400' };
  };

  return (
    <div className="max-w-6xl mx-auto animate-fade-in">
      {/* Back Button - Properly positioned below header */}
      <div className="mb-6 md:mb-8">
        <button
          onClick={() => navigate('/')}
          className="group inline-flex items-center space-x-2 px-5 py-2.5 md:px-6 md:py-3 bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-lg md:rounded-xl font-semibold hover:from-gray-600 hover:to-gray-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-x-0.5 active:scale-95"
        >
          <svg
            className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          <span className="text-sm md:text-base">Back to List</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        {/* Header Section */}
        <div className="relative bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 p-8 md:p-12 overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -ml-48 -mb-48"></div>
          
          <div className="relative flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-10">
            <div className="flex-shrink-0 relative group">
              <div className="absolute inset-0 bg-white/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
              <div className="relative bg-white rounded-3xl p-6 shadow-2xl transform group-hover:scale-105 transition-transform duration-500">
                <img
                  src={selectedPokemon.sprites.other?.['official-artwork']?.front_default || selectedPokemon.sprites.front_default || 'https://via.placeholder.com/200?text=Pokemon'}
                  alt={selectedPokemon.name}
                  className="w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-2xl"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = selectedPokemon.sprites.front_default || 'https://via.placeholder.com/200?text=Pokemon';
                  }}
                />
              </div>
            </div>
            <div className="text-white flex-1 text-center md:text-left">
              <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                <p className="text-lg font-bold">#{selectedPokemon.id.toString().padStart(3, '0')}</p>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold capitalize mb-4 drop-shadow-lg">
                {selectedPokemon.name}
              </h1>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                {selectedPokemon.types.map((type, index) => {
                  const typeColors = getTypeColor(type.type.name);
                  return (
                    <span
                      key={type.slot}
                      style={{ animationDelay: `${index * 0.1}s` }}
                      className={`${typeColors.bg} ${typeColors.text} px-6 py-3 rounded-full font-bold capitalize text-lg shadow-lg border-2 ${typeColors.border} transform hover:scale-110 transition-transform duration-300 animate-fade-in`}
                    >
                      {type.type.name}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Physical Stats */}
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-6 md:p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span>Physical Stats</span>
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm">
                  <span className="text-gray-600 font-medium">Height</span>
                  <span className="font-bold text-gray-800 text-lg">{(selectedPokemon.height / 10).toFixed(1)} m</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm">
                  <span className="text-gray-600 font-medium">Weight</span>
                  <span className="font-bold text-gray-800 text-lg">{(selectedPokemon.weight / 10).toFixed(1)} kg</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm">
                  <span className="text-gray-600 font-medium">Base Experience</span>
                  <span className="font-bold text-gray-800 text-lg">{selectedPokemon.base_experience}</span>
                </div>
              </div>
            </div>

            {/* Abilities */}
            <div className="bg-gradient-to-br from-gray-50 to-purple-50 rounded-2xl p-6 md:p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>Abilities</span>
              </h3>
              <div className="space-y-3">
                {selectedPokemon.abilities.map((ability) => (
                  <div
                    key={ability.slot}
                    className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <span className="capitalize text-gray-700 font-semibold text-lg">
                      {ability.ability.name.replace('-', ' ')}
                    </span>
                    {ability.is_hidden && (
                      <span className="text-xs bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 px-3 py-1.5 rounded-full font-bold shadow-sm">
                        Hidden
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Base Stats */}
          <div className="bg-gradient-to-br from-gray-50 to-indigo-50 rounded-2xl p-6 md:p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center space-x-2">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span>Base Stats</span>
            </h3>
            <div className="space-y-5">
              {selectedPokemon.stats.map((stat, index) => {
                const statPercentage = Math.min((stat.base_stat / 255) * 100, 100);
                const getStatColor = () => {
                  if (statPercentage > 66) return 'bg-gradient-to-r from-green-500 to-emerald-500';
                  if (statPercentage > 33) return 'bg-gradient-to-r from-yellow-400 to-yellow-500';
                  return 'bg-gradient-to-r from-red-500 to-orange-500';
                };
                return (
                  <div key={stat.stat.name} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 capitalize font-semibold text-lg">
                        {stat.stat.name.replace('-', ' ')}
                      </span>
                      <span className="font-bold text-gray-800 text-lg">{stat.base_stat}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4 shadow-inner overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${getStatColor()} shadow-sm`}
                        style={{ width: `${statPercentage}%`, transitionDelay: `${index * 0.1}s` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonDetails;

