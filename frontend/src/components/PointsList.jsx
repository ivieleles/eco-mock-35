import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Clock, Star, Navigation, CheckCircle, XCircle, Smartphone, Monitor, Tablet } from 'lucide-react';

const PointsList = () => {
  const [collectionPoints, setCollectionPoints] = useState([]);
  const [filteredPoints, setFilteredPoints] = useState([]);
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({});
  const pointsPerPage = 5;

  useEffect(() => {
    fetchCollectionPoints();
  }, []);

  useEffect(() => {
    // Listen for filter changes
    const handleFiltersChange = (event) => {
      setFilters(event.detail);
      applyFilters(collectionPoints, event.detail);
    };

    // Listen for point selection from map
    const handlePointSelected = (event) => {
      setSelectedPoint(event.detail);
    };

    // Listen for open now filter
    const handleFilterOpenNow = () => {
      const openPoints = collectionPoints.filter(point => point.isOpen);
      setFilteredPoints(openPoints);
      setCurrentPage(1);
    };

    window.addEventListener('filtersChanged', handleFiltersChange);
    window.addEventListener('pointSelected', handlePointSelected);
    window.addEventListener('filterOpenNow', handleFilterOpenNow);
    
    return () => {
      window.removeEventListener('filtersChanged', handleFiltersChange);
      window.removeEventListener('pointSelected', handlePointSelected);
      window.removeEventListener('filterOpenNow', handleFilterOpenNow);
    };
  }, [collectionPoints]);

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
      // setFilteredPoints(data);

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
            reviewCount: 128,
            distance: 2.3,
            isOpen: true,
            capacity: 'alta',
            lastUpdate: '2024-01-15T10:30:00Z',
            description: 'Ponto de coleta completo com suporte a diversos tipos de equipamentos eletrônicos.',
            features: ['estacionamento', 'acessibilidade', '24h']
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
            reviewCount: 95,
            distance: 3.1,
            isOpen: true,
            capacity: 'media',
            lastUpdate: '2024-01-15T09:15:00Z',
            description: 'Especializado em equipamentos corporativos e notebooks.',
            features: ['wifi', 'estacionamento']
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
            reviewCount: 67,
            distance: 4.7,
            isOpen: false,
            capacity: 'baixa',
            lastUpdate: '2024-01-15T08:45:00Z',
            description: 'Foco em dispositivos móveis e acessórios.',
            features: ['transporte_publico']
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
            reviewCount: 203,
            distance: 5.2,
            isOpen: true,
            capacity: 'alta',
            lastUpdate: '2024-01-15T11:00:00Z',
            description: 'Grande variedade de equipamentos aceitos, localizado em shopping center.',
            features: ['estacionamento', 'alimentacao', 'acessibilidade']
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
            reviewCount: 156,
            distance: 6.8,
            isOpen: true,
            capacity: 'alta',
            lastUpdate: '2024-01-15T10:15:00Z',
            description: 'Especialista em equipamentos corporativos e servidores.',
            features: ['estacionamento', 'wifi', 'certificados']
          }
        ];
        
        setCollectionPoints(mockPoints);
        setFilteredPoints(mockPoints);
        setIsLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Erro ao carregar pontos de coleta:', error);
      setIsLoading(false);
    }
  };

  const applyFilters = (points, filterData) => {
    let filtered = [...points];

    // Search filter
    if (filterData.search) {
      filtered = filtered.filter(point => 
        point.name.toLowerCase().includes(filterData.search.toLowerCase()) ||
        point.address.toLowerCase().includes(filterData.search.toLowerCase())
      );
    }

    // Distance filter
    if (filterData.distance) {
      filtered = filtered.filter(point => point.distance <= filterData.distance);
    }

    // Sort
    if (filterData.sortBy) {
      filtered.sort((a, b) => {
        switch (filterData.sortBy) {
          case 'distance':
            return a.distance - b.distance;
          case 'rating':
            return b.rating - a.rating;
          case 'name':
            return a.name.localeCompare(b.name);
          case 'capacity':
            const capacityOrder = { 'alta': 3, 'media': 2, 'baixa': 1 };
            return capacityOrder[b.capacity] - capacityOrder[a.capacity];
          default:
            return 0;
        }
      });
    }

    setFilteredPoints(filtered);
    setCurrentPage(1);
  };

  const getMaterialIcon = (material) => {
    switch (material) {
      case 'smartphones':
        return <Smartphone className="h-4 w-4" />;
      case 'notebooks':
      case 'monitores':
        return <Monitor className="h-4 w-4" />;
      case 'tablets':
        return <Tablet className="h-4 w-4" />;
      default:
        return <div className="h-4 w-4 bg-gray-300 rounded"></div>;
    }
  };

  const getCapacityColor = (capacity) => {
    switch (capacity) {
      case 'alta': return 'bg-green-100 text-green-800';
      case 'media': return 'bg-yellow-100 text-yellow-800';
      case 'baixa': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCapacityText = (capacity) => {
    switch (capacity) {
      case 'alta': return 'Alta capacidade';
      case 'media': return 'Média capacidade';
      case 'baixa': return 'Baixa capacidade';
      default: return 'Capacidade desconhecida';
    }
  };

  const handlePointClick = (point) => {
    setSelectedPoint(point);
    // Notify map component
    window.dispatchEvent(new CustomEvent('pointSelected', { detail: point }));
  };

  const handleDirections = (point) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${point.coordinates.lat},${point.coordinates.lng}`;
    window.open(url, '_blank');
  };

  const paginatedPoints = filteredPoints.slice(
    (currentPage - 1) * pointsPerPage,
    currentPage * pointsPerPage
  );

  const totalPages = Math.ceil(filteredPoints.length / pointsPerPage);

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-40 mb-4"></div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-4">
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm">
      {/* Header */}
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Lista de Pontos</h3>
          <span className="text-sm text-gray-600">
            {filteredPoints.length} resultado{filteredPoints.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Points List */}
      <div className="divide-y divide-gray-200">
        {paginatedPoints.length === 0 ? (
          <div className="p-6 text-center">
            <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 mb-2">Nenhum ponto de coleta encontrado</p>
            <p className="text-sm text-gray-400">
              Tente ajustar os filtros ou expandir a área de busca
            </p>
          </div>
        ) : (
          paginatedPoints.map((point) => (
            <div
              key={point.id}
              className={`p-6 hover:bg-gray-50 cursor-pointer transition-colors ${
                selectedPoint?.id === point.id ? 'bg-green-50 border-l-4 border-green-500' : ''
              }`}
              onClick={() => handlePointClick(point)}
            >
              {/* Point Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="text-lg font-semibold text-gray-900">{point.name}</h4>
                    {point.isOpen ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span>{point.rating}</span>
                      <span className="text-gray-400">({point.reviewCount})</span>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <Navigation className="h-4 w-4" />
                      <span>{point.distance}km</span>
                    </div>
                    
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      getCapacityColor(point.capacity)
                    }`}>
                      {getCapacityText(point.capacity)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Address and Contact */}
              <div className="space-y-2 mb-4">
                <div className="flex items-start space-x-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>{point.address}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  <span>{point.phone}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock className="h-4 w-4 flex-shrink-0" />
                  <span>{point.hours}</span>
                </div>
              </div>

              {/* Materials Accepted */}
              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2">Materiais aceitos:</p>
                <div className="flex flex-wrap gap-2">
                  {point.materials.slice(0, 4).map((material, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-1 px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {getMaterialIcon(material)}
                      <span className="capitalize">{material}</span>
                    </div>
                  ))}
                  {point.materials.length > 4 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{point.materials.length - 4} mais
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-4">{point.description}</p>

              {/* Features */}
              {point.features && point.features.length > 0 && (
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {point.features.map((feature, index) => (
                      <span
                        key={index}
                        className="inline-flex px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
                      >
                        {feature.replace('_', ' ')}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="text-xs text-gray-500">
                  Atualizado: {new Date(point.lastUpdate).toLocaleDateString('pt-BR')}
                </div>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDirections(point);
                  }}
                  className="flex items-center space-x-1 px-3 py-1 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-md transition-colors text-sm font-medium"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Como chegar</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Mostrando {((currentPage - 1) * pointsPerPage) + 1} a {Math.min(currentPage * pointsPerPage, filteredPoints.length)} de {filteredPoints.length} pontos
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Anterior
              </button>
              
              <span className="px-3 py-2 text-sm text-gray-700">
                {currentPage} de {totalPages}
              </span>
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Próxima
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PointsList;