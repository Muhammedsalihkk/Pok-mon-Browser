import { PokemonListItem } from '../types/pokemon';

interface PokemonCardProps {
  pokemon: PokemonListItem;
  onClick: () => void;
}

const PokemonCard = ({ pokemon, onClick }: PokemonCardProps) => {
  const getPokemonId = (url: string): string => {
    const parts = url.split('/');
    return parts[parts.length - 2];
  };

  const pokemonId = getPokemonId(pokemon.url);
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`;

  return (
    <div
      onClick={onClick}
      className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 cursor-pointer overflow-hidden group border border-gray-100"
    >
      {/* Card glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/0 via-purple-400/0 to-indigo-400/0 group-hover:from-blue-400/10 group-hover:via-purple-400/10 group-hover:to-indigo-400/10 transition-all duration-500 rounded-2xl"></div>
      
      {/* Pokemon Image Section */}
      <div className="relative bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6 md:p-8 border-b border-gray-100">
        <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-bold text-gray-600 shadow-sm">
          #{pokemonId.padStart(3, '0')}
        </div>
        <div className="flex justify-center items-center min-h-[140px]">
          <img
            src={imageUrl}
            alt={pokemon.name}
            className="w-32 h-32 md:w-36 md:h-36 object-contain group-hover:scale-125 transition-transform duration-500 drop-shadow-2xl filter group-hover:brightness-110"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200?text=Pokemon';
            }}
          />
        </div>
      </div>
      
      {/* Card Content */}
      <div className="p-5 md:p-6 relative z-10">
        <h3 className="text-xl md:text-2xl font-extrabold text-gray-800 capitalize mb-4 text-center group-hover:text-blue-600 transition-colors duration-300">
          {pokemon.name}
        </h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-3 px-4 rounded-xl font-bold hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg flex items-center justify-center space-x-2 group/btn"
        >
          <span>View Details</span>
          <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      
      {/* Hover effect border */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-400/50 rounded-2xl transition-all duration-500 pointer-events-none"></div>
    </div>
  );
};

export default PokemonCard;

