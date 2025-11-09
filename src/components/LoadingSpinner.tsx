const LoadingSpinner = () => {
  return (
    <div className="flex flex-col justify-center items-center py-20 min-h-[60vh]">
      <div className="relative">
        <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <div className="absolute top-0 left-0 w-20 h-20 border-4 border-transparent border-t-red-600 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 border-4 border-transparent border-t-purple-600 rounded-full animate-spin" style={{ animationDuration: '2s' }}></div>
      </div>
      <p className="mt-8 text-gray-600 font-semibold text-lg animate-pulse">Loading Pokémon...</p>
    </div>
  );
};

export default LoadingSpinner;

