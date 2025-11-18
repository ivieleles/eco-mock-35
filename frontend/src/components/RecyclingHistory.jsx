import React, { useState, useEffect } from 'react';
import { Smartphone, Monitor, Tablet, Calendar, Filter, Search, ChevronDown, Star, MapPin } from 'lucide-react';

const RecyclingHistory = () => {
  const [history, setHistory] = useState([]);
  const [filteredHistory, setFilteredHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    status: 'all',
    dateRange: '30days'
  });
  const [sortBy, setSortBy] = useState('date-desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchRecyclingHistory();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [history, filters, sortBy]);

  const fetchRecyclingHistory = async () => {
    try {
      // TODO: Connect to the backend API when ready.
      // const response = await fetch('http://localhost:8000/api/user/recycling-history', {
      //   headers: {
      //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
      //     'Content-Type': 'application/json'
      //   }
      // });
      // const data = await response.json();
      // setHistory(data);

      // Mock recycling history
      setTimeout(() => {
        const mockHistory = [
          {
            id: '1',
            deviceType: 'smartphone',
            deviceName: 'iPhone 12 Pro',
            brand: 'Apple',
            model: 'A2341',
            condition: 'Bom',
            pointsEarned: 250,
            status: 'completed',
            recyclingDate: '2024-01-15T10:30:00Z',
            collectionPoint: 'Shopping Vila Madalena',
            estimatedValue: 'R$ 850,00',
            photos: ['photo1.jpg', 'photo2.jpg']
          },
          {
            id: '2',
            deviceType: 'laptop',
            deviceName: 'MacBook Air 2020',
            brand: 'Apple',
            model: 'M1',
            condition: 'Excelente',
            pointsEarned: 450,
            status: 'processing',
            recyclingDate: '2024-01-14T14:15:00Z',
            collectionPoint: 'Ponto Verde Paulista',
            estimatedValue: 'R$ 2.200,00',
            photos: ['photo3.jpg']
          },
          {
            id: '3',
            deviceType: 'tablet',
            deviceName: 'Samsung Galaxy Tab S7',
            brand: 'Samsung',
            model: 'SM-T870',
            condition: 'Regular',
            pointsEarned: 180,
            status: 'completed',
            recyclingDate: '2024-01-12T09:20:00Z',
            collectionPoint: 'EcoTech Centro',
            estimatedValue: 'R$ 650,00',
            photos: ['photo4.jpg', 'photo5.jpg']
          },
          {
            id: '4',
            deviceType: 'smartphone',
            deviceName: 'Samsung Galaxy S21',
            brand: 'Samsung',
            model: 'SM-G991B',
            condition: 'Bom',
            pointsEarned: 200,
            status: 'pending',
            recyclingDate: '2024-01-10T16:45:00Z',
            collectionPoint: 'Shopping Ibirapuera',
            estimatedValue: 'R$ 750,00',
            photos: ['photo6.jpg']
          },
          {
            id: '5',
            deviceType: 'laptop',
            deviceName: 'Dell XPS 13',
            brand: 'Dell',
            model: 'XPS13-9310',
            condition: 'Regular',
            pointsEarned: 320,
            status: 'completed',
            recyclingDate: '2024-01-08T11:00:00Z',
            collectionPoint: 'TechRecycle Vila Olímpia',
            estimatedValue: 'R$ 1.500,00',
            photos: ['photo7.jpg', 'photo8.jpg', 'photo9.jpg']
          }
        ];
        
        setHistory(mockHistory);
        setIsLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Erro ao carregar histórico:', error);
      setIsLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...history];

    // Search filter
    if (filters.search) {
      filtered = filtered.filter(item => 
        item.deviceName.toLowerCase().includes(filters.search.toLowerCase()) ||
        item.brand.toLowerCase().includes(filters.search.toLowerCase()) ||
        item.model.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(item => item.deviceType === filters.category);
    }

    // Status filter
    if (filters.status !== 'all') {
      filtered = filtered.filter(item => item.status === filters.status);
    }

    // Date range filter
    const now = new Date();
    if (filters.dateRange !== 'all') {
      const days = parseInt(filters.dateRange.replace('days', ''));
      const cutoff = new Date(now.getTime() - (days * 24 * 60 * 60 * 1000));
      filtered = filtered.filter(item => new Date(item.recyclingDate) >= cutoff);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date-desc':
          return new Date(b.recyclingDate) - new Date(a.recyclingDate);
        case 'date-asc':
          return new Date(a.recyclingDate) - new Date(b.recyclingDate);
        case 'points-desc':
          return b.pointsEarned - a.pointsEarned;
        case 'points-asc':
          return a.pointsEarned - b.pointsEarned;
        default:
          return 0;
      }
    });

    setFilteredHistory(filtered);
    setCurrentPage(1);
  };

  const getDeviceIcon = (deviceType) => {
    switch (deviceType) {
      case 'smartphone':
        return <Smartphone className="h-5 w-5" />;
      case 'laptop':
        return <Monitor className="h-5 w-5" />;
      case 'tablet':
        return <Tablet className="h-5 w-5" />;
      default:
        return <Smartphone className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Concluído';
      case 'processing':
        return 'Processando';
      case 'pending':
        return 'Pendente';
      default:
        return 'Desconhecido';
    }
  };

  const paginatedHistory = filteredHistory.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(filteredHistory.length / itemsPerPage);

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-48 mb-6"></div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center space-x-4 mb-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                  <div className="space-y-2 flex-1">
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                  <div className="h-6 bg-gray-200 rounded w-16"></div>
                </div>
                <div className="h-3 bg-gray-200 rounded w-full"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Histórico de Reciclagem</h2>
        <div className="text-sm text-gray-500">
          {filteredHistory.length} item{filteredHistory.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar dispositivo..."
            value={filters.search}
            onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        {/* Category Filter */}
        <select
          value={filters.category}
          onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="all">Todos os tipos</option>
          <option value="smartphone">Smartphones</option>
          <option value="laptop">Laptops</option>
          <option value="tablet">Tablets</option>
        </select>

        {/* Status Filter */}
        <select
          value={filters.status}
          onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="all">Todos os status</option>
          <option value="completed">Concluído</option>
          <option value="processing">Processando</option>
          <option value="pending">Pendente</option>
        </select>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="date-desc">Mais recentes</option>
          <option value="date-asc">Mais antigos</option>
          <option value="points-desc">Mais pontos</option>
          <option value="points-asc">Menos pontos</option>
        </select>
      </div>

      {/* History List */}
      <div className="space-y-4">
        {paginatedHistory.length === 0 ? (
          <div className="text-center py-8">
            <Smartphone className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Nenhum item encontrado</p>
            <p className="text-sm text-gray-400 mt-1">
              Tente ajustar os filtros ou faça sua primeira reciclagem!
            </p>
          </div>
        ) : (
          paginatedHistory.map((item) => (
            <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-2 rounded-lg text-green-600">
                    {getDeviceIcon(item.deviceType)}
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.deviceName}</h3>
                    <p className="text-sm text-gray-600">{item.brand} {item.model}</p>
                    <p className="text-xs text-gray-500">
                      Condição: {item.condition} • Valor estimado: {item.estimatedValue}
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center space-x-1 mb-1">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="font-semibold text-green-600">+{item.pointsEarned}</span>
                  </div>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(item.status)}`}>
                    {getStatusText(item.status)}
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(item.recyclingDate).toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>{item.collectionPoint}</span>
                </div>
              </div>
              
              {item.photos && item.photos.length > 0 && (
                <div className="mt-3 flex space-x-2">
                  <span className="text-sm text-gray-600">{item.photos.length} foto{item.photos.length > 1 ? 's' : ''}</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-gray-500">
            Mostrando {((currentPage - 1) * itemsPerPage) + 1} a {Math.min(currentPage * itemsPerPage, filteredHistory.length)} de {filteredHistory.length} itens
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
              Página {currentPage} de {totalPages}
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
      )}
    </div>
  );
};

export default RecyclingHistory;