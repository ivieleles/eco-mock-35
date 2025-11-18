import React from 'react';
import UserInfo from '../components/UserInfo';
import QRCodeViewer from '../components/QRCodeViewer';
import PointsDisplay from '../components/PointsDisplay';
import RecyclingHistory from '../components/RecyclingHistory';
import RedemptionForm from '../components/RedemptionForm';

const UserProfile = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Meu Perfil</h1>
          <p className="text-gray-600">Gerencie suas informações, pontos e histórico de reciclagem</p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-6">
            <UserInfo />
            <QRCodeViewer />
            <PointsDisplay />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            <RecyclingHistory />
            <RedemptionForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;