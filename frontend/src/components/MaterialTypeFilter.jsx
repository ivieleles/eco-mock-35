import React, { useState, useEffect } from 'react';
import { Smartphone, Monitor, Tablet, Headphones, Battery, Printer, Server, HardDrive, Check } from 'lucide-react';

const MaterialTypeFilter = () => {
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [materialCounts, setMaterialCounts] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  const materialTypes = [
    {
      id: 'smartphones',
      name: 'Smartphones',
      icon: Smartphone,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      description: 'Celulares e dispositivos móveis'
    },
    {
      id: 'tablets',
      name: 'Tablets',
      icon: Tablet,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      description: 'iPads, tablets Android e e-readers'
    },
    {
      id: 'notebooks',
      name: 'Notebooks',
      icon: Monitor,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      description: 'Laptops e ultrabooks'
    },
    {
      id: 'monitores',
      name: 'Monitores',
      icon: Monitor,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      description: 'Telas LCD, LED e CRT'
    },
    {
      id: 'impressoras',
      name: 'Impressoras',
      icon: Printer,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      description: 'Impressoras e scanners'
    },
    {
      id: 'acessorios',
      name: 'Acessórios',
      icon: Headphones,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
      description: 'Cabos, carregadores, fones'
    },
    {
      id: 'baterias',
      name: 'Baterias',
      icon: Battery,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      description: 'Baterias de dispositivos eletrônicos'
    },
    {
      id: 'servidores',
      name: 'Servidores',
      icon: Server,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50',
      description: 'Equipamentos corporativos'
    }
  ];

  useEffect(() => {
    fetchMaterialCounts();
  }, []);

  useEffect(() => {
    // Emit filter changes to other components
    window.dispatchEvent(new CustomEvent('materialsFilterChanged', { 
      detail: { materials: selectedMaterials }
    }));
  }, [selectedMaterials]);

  const fetchMaterialCounts = async () => {
    try {
      // TODO: Connect to the backend API when ready.
      // const response = await fetch('http://localhost:8000/api/collection-points/material-counts', {
      //   headers: {
      //     'Content-Type': 'application/json'
      //   }
      // });
      // const data = await response.json();
      // setMaterialCounts(data);

      // Mock material counts
      setTimeout(() => {
        const mockCounts = {
          smartphones: 5,
          tablets: 4,
          notebooks: 4,
          monitores: 3,
          impressoras: 2,
          acessorios: 3,
          baterias: 2,
          servidores: 1
        };
        
        setMaterialCounts(mockCounts);
        setIsLoading(false);
      }, 800);
    } catch (error) {
      console.error('Erro ao carregar contadores de materiais:', error);
      setIsLoading(false);
    }
  };

  const toggleMaterial = (materialId) => {
    setSelectedMaterials(prev => {
      if (prev.includes(materialId)) {
        return prev.filter(id => id !== materialId);
      } else {
        return [...prev, materialId];
      }
    });
  };

  const selectAllMaterials = () => {
    if (selectedMaterials.length === materialTypes.length) {
      setSelectedMaterials([]);
    } else {
      setSelectedMaterials(materialTypes.map(material => material.id));
    }
  };

  const clearAllMaterials = () => {
    setSelectedMaterials([]);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="animate-pulse">
          <div className="h-5 bg-gray-200 rounded w-32 mb-4"></div>
          <div className="space-y-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-20 mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Tipos de Material</h3>
        <div className="flex space-x-2">
          <button
            onClick={selectAllMaterials}
            className="text-xs text-green-600 hover:text-green-700 font-medium"
          >
            {selectedMaterials.length === materialTypes.length ? 'Desmarcar' : 'Selecionar'} todos
          </button>
          {selectedMaterials.length > 0 && (
            <button
              onClick={clearAllMaterials}
              className="text-xs text-gray-500 hover:text-red-600 font-medium"
            >
              Limpar
            </button>
          )}
        </div>
      </div>

      {/* Selected Materials Summary */}
      {selectedMaterials.length > 0 && (
        <div className="mb-4 p-3 bg-green-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Check className="h-4 w-4 text-green-600" />
            <span className="text-sm font-medium text-green-900">
              {selectedMaterials.length} tipo{selectedMaterials.length > 1 ? 's' : ''} selecionado{selectedMaterials.length > 1 ? 's' : ''}
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {selectedMaterials.map(materialId => {
              const material = materialTypes.find(m => m.id === materialId);
              return (
                <span
                  key={materialId}
                  className="inline-flex px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full"
                >
                  {material?.name}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Material Types List */}
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {materialTypes.map((material) => {
          const IconComponent = material.icon;
          const isSelected = selectedMaterials.includes(material.id);
          const count = materialCounts[material.id] || 0;
          
          return (
            <div
              key={material.id}
              onClick={() => toggleMaterial(material.id)}
              className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                isSelected
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${material.bgColor} ${material.color}`}>
                  <IconComponent className="h-5 w-5" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className={`text-sm font-medium ${
                      isSelected ? 'text-green-900' : 'text-gray-900'
                    }`}>
                      {material.name}
                    </p>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        count > 0
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {count} ponto{count !== 1 ? 's' : ''}
                      </span>
                      {isSelected && (
                        <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                          <Check className="h-3 w-3 text-white" />
                        </div>
                      )}
                    </div>
                  </div>
                  <p className={`text-xs mt-1 ${
                    isSelected ? 'text-green-700' : 'text-gray-500'
                  }`}>
                    {material.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Popular Materials */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Mais Procurados</h4>
        <div className="flex flex-wrap gap-2">
          {materialTypes
            .filter(material => (materialCounts[material.id] || 0) >= 3)
            .slice(0, 3)
            .map((material) => (
              <button
                key={material.id}
                onClick={() => toggleMaterial(material.id)}
                className={`inline-flex items-center space-x-1 px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                  selectedMaterials.includes(material.id)
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <material.icon className="h-3 w-3" />
                <span>{material.name}</span>
              </button>
            ))
          }
        </div>
      </div>

      {/* Help Text */}
      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-xs text-blue-800">
          <strong>Dica:</strong> Selecione os tipos de materiais que você deseja reciclar para encontrar pontos de coleta especializados.
        </p>
      </div>
    </div>
  );
};

export default MaterialTypeFilter;