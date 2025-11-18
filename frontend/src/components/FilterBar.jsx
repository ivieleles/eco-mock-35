import React, { useState, useEffect } from 'react';
import { Search, MapPin, Filter, X, Navigation } from 'lucide-react';

const FilterBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [distanceFilter, setDistanceFilter] = useState(10);
  const [sortBy, setSortBy] = useState('distance');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState([]);

  useEffect(() => {
    // Emit filter changes to other components
    const filters = {
      search: searchQuery,
      location: locationFilter,
      distance: distanceFilter,
      sortBy: sortBy
    };
    
    window.dispatchEvent(new CustomEvent('filtersChanged', { detail: filters }));
    
    // Update active filters display
    const active = [];
    if (searchQuery) active.push({ type: 'search', value: searchQuery });
    if (locationFilter) active.push({ type: 'location', value: locationFilter });
    if (distanceFilter !== 10) active.push({ type: 'distance', value: `${distanceFilter}km` });
    if (sortBy !== 'distance') active.push({ type: 'sort', value: getSortLabel(sortBy) });
    
    setActiveFilters(active);
  }, [searchQuery, locationFilter, distanceFilter, sortBy]);

  const getSortLabel = (value) => {
    switch (value) {
      case 'distance': return 'Distância';
      case 'rating': return 'Avaliação';
      case 'name': return 'Nome';
      case 'capacity': return 'Capacidade';
      default: return value;
    }
  };

  const clearFilter = (filterType) => {
    switch (filterType) {
      case 'search':
        setSearchQuery('');
        break;
      case 'location':
        setLocationFilter('');
        break;
      case 'distance':
        setDistanceFilter(10);
        break;
      case 'sort':
        setSortBy('distance');
        break;
    }
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setLocationFilter('');
    setDistanceFilter(10);
    setSortBy('distance');
  };

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationFilter('Minha localização atual');
          // Emit location update
          window.dispatchEvent(new CustomEvent('locationUpdated', { 
            detail: {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            }
          }));
        },
        (error) => {
          console.warn('Erro ao obter localização:', error);
        }
      );
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      {/* Main Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar pontos de coleta..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        {/* Location Input */}
        <div className="flex-1 relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Localização ou CEP..."
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="w-full pl-10 pr-12 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          <button
            onClick={handleCurrentLocation}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-green-600 transition-colors"
            title="Usar localização atual"
          >
            <Navigation className="h-4 w-4" />
          </button>
        </div>

        {/* Advanced Filters Toggle */}
        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className={`flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors ${
            isFilterOpen ? 'bg-gray-50 border-green-500' : ''
          }`}
        >
          <Filter className="h-4 w-4" />
          <span>Filtros</span>
        </button>
      </div>

      {/* Advanced Filters Panel */}
      {isFilterOpen && (
        <div className="border-t border-gray-200 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Distance Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Distância máxima: {distanceFilter}km
              </label>
              <input
                type="range"
                min="1"
                max="50"
                value={distanceFilter}
                onChange={(e) => setDistanceFilter(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>1km</span>
                <span>50km</span>
              </div>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ordenar por
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="distance">Distância</option>
                <option value="rating">Avaliação</option>
                <option value="name">Nome (A-Z)</option>
                <option value="capacity">Capacidade</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-gray-200">
          <span className="text-sm text-gray-600 font-medium">Filtros ativos:</span>
          
          {activeFilters.map((filter, index) => (
            <span
              key={index}
              className="inline-flex items-center space-x-1 px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full"
            >
              <span>{filter.value}</span>
              <button
                onClick={() => clearFilter(filter.type)}
                className="ml-1 p-0.5 hover:bg-green-200 rounded-full transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
          
          <button
            onClick={clearAllFilters}
            className="text-sm text-gray-500 hover:text-red-600 transition-colors ml-2"
          >
            Limpar todos
          </button>
        </div>
      )}

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-2 mt-4">
        <button
          onClick={() => setDistanceFilter(5)}
          className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors"
        >
          Até 5km
        </button>
        
        <button
          onClick={() => setSortBy('rating')}
          className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors"
        >
          Melhor avaliados
        </button>
        
        <button
          onClick={() => {
            setSearchQuery('shopping');
          }}
          className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors"
        >
          Shoppings
        </button>
        
        <button
          onClick={() => {
            // Filter for points open now
            window.dispatchEvent(new CustomEvent('filterOpenNow'));
          }}
          className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full hover:bg-green-200 transition-colors"
        >
          Aberto agora
        </button>
      </div>
    </div>
  );
};

export default FilterBar;