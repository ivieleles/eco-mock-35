import React from 'react';
import MapView from '../components/MapView';
import FilterBar from '../components/FilterBar';
import PointsList from '../components/PointsList';
import MaterialTypeFilter from '../components/MaterialTypeFilter';

const CollectionPoints = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Pontos de Coleta</h1>
          <p className="text-gray-600">Encontre pontos de coleta próximos para reciclar seus dispositivos eletrônicos</p>
        </div>

        {/* Filters Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          <div className="lg:col-span-3">
            <FilterBar />
          </div>
          <div className="lg:col-span-1">
            <MaterialTypeFilter />
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="lg:col-span-1">
            <MapView />
          </div>
          <div className="lg:col-span-1">
            <PointsList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectionPoints;