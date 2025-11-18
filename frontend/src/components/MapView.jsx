import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Navigation, ZoomIn, ZoomOut, RotateCcw, Locate } from 'lucide-react';

const MapView = () => {
  const [collectionPoints, setCollectionPoints] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [mapCenter, setMapCenter] = useState({ lat: -23.5505, lng: -46.6333 }); // São Paulo
  const [zoom, setZoom] = useState(12);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({ materials: [], distance: 10 });
  const mapRef = useRef(null);

  useEffect(() => {
    fetchCollectionPoints();
    getCurrentLocation();
  }, []);

  useEffect(() => {
    // Listen for filter changes from other components
    const handleFiltersChange = (event) => {
      setFilters(event.detail);
    };

    window.addEventListener('filtersChanged', handleFiltersChange);
    return () => window.removeEventListener('filtersChanged', handleFiltersChange);
  }, []);

  const fetchCollectionPoints = async () => {
    try {
      // TODO: Connect to the backend API when ready.
      // const response = await fetch('http://localhost:8000/api/collection-points', {
      //   headers: {
      //     'Content-Type': 'application/json'
      //   }
      // });
      // const data = await response.json();
      // setCollectionPoints(data);

      // Mock collection points data
      setTimeout(() => {
        const mockPoints = [
          {
            id: '1',
            name: 'Shopping Vila Madalena',
            address: 'Rua Fradique Coutinho, 50 - Vila Madalena, São Paulo - SP',
            coordinates: { lat: -23.5505, lng: -46.6833 },
            materials: ['smartphones', 'tablets', 'notebooks', 'acessorios'],
            hours: 'Segunda a Sábado: 10h às 22h / Domingo: 14h às 20h',
            phone: '(11) 3031-4000',
            rating: 4.5,
            distance: 2.3,
            isOpen: true,
            capacity: 'alta',
            lastUpdate: '2024-01-15T10:30:00Z'
          },
          {
            id: '2',
            name: 'Ponto Verde Paulista',
            address: 'Av. Paulista, 1230 - Bela Vista, São Paulo - SP',
            coordinates: { lat: -23.5629, lng: -46.6544 },
            materials: ['smartphones', 'notebooks', 'monitores', 'impressoras'],
            hours: 'Segunda a Sexta: 8h às 18h',
            phone: '(11) 3251-2000',
            rating: 4.8,
            distance: 3.1,
            isOpen: true,
            capacity: 'media',
            lastUpdate: '2024-01-15T09:15:00Z'
          },
          {
            id: '3',
            name: 'EcoTech Centro',
            address: 'Rua XV de Novembro, 268 - Centro, São Paulo - SP',
            coordinates: { lat: -23.5431, lng: -46.6291 },
            materials: ['tablets', 'smartphones', 'acessorios', 'baterias'],
            hours: 'Segunda a Sexta: 9h às 17h',
            phone: '(11) 3106-8000',
            rating: 4.2,
            distance: 4.7,
            isOpen: false,
            capacity: 'baixa',
            lastUpdate: '2024-01-15T08:45:00Z'
          },
          {
            id: '4',
            name: 'Shopping Ibirapuera',
            address: 'Av. Ibirapuera, 3103 - Indianópolis, São Paulo - SP',
            coordinates: { lat: -23.5751, lng: -46.6518 },
            materials: ['smartphones', 'notebooks', 'tablets', 'monitores'],
            hours: 'Segunda a Sábado: 10h às 22h / Domingo: 14h às 20h',
            phone: '(11) 5095-2300',
            rating: 4.6,
            distance: 5.2,
            isOpen: true,
            capacity: 'alta',
            lastUpdate: '2024-01-15T11:00:00Z'
          },
          {
            id: '5',
            name: 'TechRecycle Vila Olímpia',
            address: 'Rua Funchal, 573 - Vila Olímpia, São Paulo - SP',
            coordinates: { lat: -23.5950, lng: -46.6855 },
            materials: ['notebooks', 'monitores', 'impressoras', 'servidores'],
            hours: 'Segunda a Sexta: 8h às 18h / Sábado: 8h às 12h',
            phone: '(11) 3045-7000',
            rating: 4.9,
            distance: 6.8,
            isOpen: true,
            capacity: 'alta',
            lastUpdate: '2024-01-15T10:15:00Z'
          }
        ];
        
        setCollectionPoints(mockPoints);
        setIsLoading(false);
      }, 1500);
    } catch (error) {
      console.error('Erro ao carregar pontos de coleta:', error);
      setIsLoading(false);
    }
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(location);
          setMapCenter(location);
        },
        (error) => {
          console.warn('Erro ao obter localização:', error);
        }
      );
    }
  };

  const handlePointClick = (point) => {
    setSelectedPoint(point);
    setMapCenter(point.coordinates);
    setZoom(15);

    // Dispatch event to update other components
    window.dispatchEvent(new CustomEvent('pointSelected', { detail: point }));
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 1, 18));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 1, 8));
  };

  const handleResetView = () => {
    setMapCenter(userLocation || { lat: -23.5505, lng: -46.6333 });
    setZoom(12);
    setSelectedPoint(null);
  };

  const getPointColor = (point) => {
    if (!point.isOpen) return '#6B7280'; // gray-500
    switch (point.capacity) {
      case 'alta': return '#10B981'; // emerald-500
      case 'media': return '#F59E0B'; // amber-500
      case 'baixa': return '#EF4444'; // red-500
      default: return '#6B7280';
    }
  };

  const filteredPoints = collectionPoints.filter(point => {
    if (filters.materials.length > 0) {
      return filters.materials.some(material => point.materials.includes(material));
    }
    return point.distance <= filters.distance;
  });

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      {/* Map Header */}
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Mapa</h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">
              {filteredPoints.length} ponto{filteredPoints.length !== 1 ? 's' : ''} encontrado{filteredPoints.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative h-96 bg-gray-100">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-2"></div>
              <p className="text-gray-500 text-sm">Carregando mapa...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Mock Map Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100">
              {/* Grid lines to simulate map */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
                <defs>
                  <pattern id="grid" width="40" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 30" fill="none" stroke="#E5E7EB" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)"/>
              </svg>
              
              {/* Mock streets */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
                <path d="M0 150 L400 150" stroke="#D1D5DB" strokeWidth="2"/>
                <path d="M200 0 L200 300" stroke="#D1D5DB" strokeWidth="2"/>
                <path d="M100 0 L100 300" stroke="#E5E7EB" strokeWidth="1"/>
                <path d="M300 0 L300 300" stroke="#E5E7EB" strokeWidth="1"/>
              </svg>
            </div>

            {/* User Location Marker */}
            {userLocation && (
              <div 
                className="absolute w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg transform -translate-x-1/2 -translate-y-1/2 z-10"
                style={{
                  left: '50%',
                  top: '50%'
                }}
              >
                <div className="absolute inset-0 bg-blue-500 rounded-full animate-pulse opacity-50"></div>
              </div>
            )}

            {/* Collection Points Markers */}
            {filteredPoints.map((point, index) => {
              const offsetX = (Math.random() - 0.5) * 300;
              const offsetY = (Math.random() - 0.5) * 200;
              
              return (
                <div
                  key={point.id}
                  className={`absolute transform -translate-x-1/2 -translate-y-full cursor-pointer z-20 ${
                    selectedPoint?.id === point.id ? 'scale-110' : 'hover:scale-105'
                  } transition-transform`}
                  style={{
                    left: `${50 + offsetX / 8}%`,
                    top: `${50 + offsetY / 8}%`
                  }}
                  onClick={() => handlePointClick(point)}
                >
                  <div 
                    className="w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center"
                    style={{ backgroundColor: getPointColor(point) }}
                  >
                    <MapPin className="h-4 w-4 text-white" />
                  </div>
                  
                  {selectedPoint?.id === point.id && (
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-white rounded-lg shadow-lg p-3 min-w-48">
                      <div className="text-sm">
                        <p className="font-semibold text-gray-900 mb-1">{point.name}</p>
                        <p className="text-gray-600 text-xs mb-1">{point.address}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">{point.distance}km</span>
                          <div className="flex items-center space-x-1">
                            <div className={`w-2 h-2 rounded-full ${
                              point.isOpen ? 'bg-green-500' : 'bg-red-500'
                            }`}></div>
                            <span className="text-xs text-gray-500">
                              {point.isOpen ? 'Aberto' : 'Fechado'}
                            </span>
                          </div>
                        </div>
                      </div>
                      {/* Arrow */}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-white"></div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Map Controls */}
            <div className="absolute top-4 right-4 flex flex-col space-y-2 z-30">
              <button
                onClick={handleZoomIn}
                className="bg-white p-2 rounded-md shadow-md hover:bg-gray-50 transition-colors"
              >
                <ZoomIn className="h-4 w-4 text-gray-600" />
              </button>
              
              <button
                onClick={handleZoomOut}
                className="bg-white p-2 rounded-md shadow-md hover:bg-gray-50 transition-colors"
              >
                <ZoomOut className="h-4 w-4 text-gray-600" />
              </button>
              
              <button
                onClick={handleResetView}
                className="bg-white p-2 rounded-md shadow-md hover:bg-gray-50 transition-colors"
              >
                <RotateCcw className="h-4 w-4 text-gray-600" />
              </button>
              
              <button
                onClick={getCurrentLocation}
                className="bg-white p-2 rounded-md shadow-md hover:bg-gray-50 transition-colors"
              >
                <Locate className="h-4 w-4 text-gray-600" />
              </button>
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-md p-3 z-30">
              <div className="text-xs font-semibold text-gray-900 mb-2">Legenda</div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-gray-600">Alta capacidade</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-xs text-gray-600">Média capacidade</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-xs text-gray-600">Baixa capacidade</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-xs text-gray-600">Sua localização</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MapView;