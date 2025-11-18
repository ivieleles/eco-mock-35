import React, { useState, useEffect } from 'react';
import { Star, TrendingUp, Gift, Trophy, Target } from 'lucide-react';

const PointsDisplay = () => {
  const [pointsData, setPointsData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  useEffect(() => {
    fetchPointsData();
  }, [selectedPeriod]);

  const fetchPointsData = async () => {
    setIsLoading(true);
    
    try {
      // TODO: Connect to the backend API when ready.
      // const response = await fetch(`http://localhost:8000/api/user/points?period=${selectedPeriod}`, {
      //   headers: {
      //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
      //     'Content-Type': 'application/json'
      //   }
      // });
      // const data = await response.json();
      // setPointsData(data);

      // Mock points data
      setTimeout(() => {
        const mockData = {
          totalPoints: 2847,
          availablePoints: 2247,
          usedPoints: 600,
          currentLevel: {
            name: 'Reciclador Expert',
            currentPoints: 2847,
            nextLevelPoints: 5000,
            progress: 57
          },
          recentEarnings: [
            { date: '2024-01-15', points: 150, description: 'Smartphone Samsung Galaxy' },
            { date: '2024-01-14', points: 80, description: 'Tablet iPad Mini' },
            { date: '2024-01-12', points: 45, description: 'Carregador USB-C' },
            { date: '2024-01-10', points: 200, description: 'Notebook Dell Inspiron' }
          ],
          monthlyStats: {
            thisMonth: 475,
            lastMonth: 320,
            growth: 48
          },
          goals: {
            monthly: { target: 500, current: 475, percentage: 95 },
            yearly: { target: 3000, current: 2847, percentage: 95 }
          }
        };
        
        setPointsData(mockData);
        setIsLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Erro ao carregar pontos:', error);
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
          <div className="space-y-4">
            <div className="h-20 bg-gray-200 rounded"></div>
            <div className="h-16 bg-gray-200 rounded"></div>
            <div className="h-24 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!pointsData) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <p className="text-gray-500 text-center">Erro ao carregar pontos</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Meus Pontos</h2>
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="text-sm border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="week">Esta semana</option>
          <option value="month">Este mês</option>
          <option value="year">Este ano</option>
        </select>
      </div>

      {/* Total Points Card */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg p-6 text-white mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm font-medium">Pontos Totais</p>
            <p className="text-3xl font-bold">{pointsData.totalPoints.toLocaleString('pt-BR')}</p>
            <p className="text-green-100 text-sm mt-1">
              {pointsData.availablePoints.toLocaleString('pt-BR')} disponíveis para resgate
            </p>
          </div>
          <div className="bg-white/20 p-3 rounded-full">
            <Star className="h-8 w-8" />
          </div>
        </div>
      </div>

      {/* Level Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">{pointsData.currentLevel.name}</span>
          <span className="text-sm text-gray-500">
            {pointsData.currentLevel.currentPoints} / {pointsData.currentLevel.nextLevelPoints}
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
          <div 
            className="bg-green-600 h-2 rounded-full transition-all duration-300" 
            style={{ width: `${pointsData.currentLevel.progress}%` }}
          ></div>
        </div>
        
        <p className="text-xs text-gray-500">
          Faltam {pointsData.currentLevel.nextLevelPoints - pointsData.currentLevel.currentPoints} pontos para o próximo nível
        </p>
      </div>

      {/* Monthly Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">Este Mês</span>
          </div>
          <p className="text-2xl font-bold text-blue-900">{pointsData.monthlyStats.thisMonth}</p>
          <div className="flex items-center mt-1">
            <span className="text-xs text-blue-700">+{pointsData.monthlyStats.growth}%</span>
          </div>
        </div>
        
        <div className="bg-purple-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Gift className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-900">Utilizados</span>
          </div>
          <p className="text-2xl font-bold text-purple-900">{pointsData.usedPoints}</p>
          <span className="text-xs text-purple-700">Pontos resgatados</span>
        </div>
      </div>

      {/* Goals */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
          <Target className="h-4 w-4 mr-2" />
          Metas
        </h3>
        
        <div className="space-y-3">
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-gray-600">Meta Mensal</span>
              <span className="text-sm font-medium text-gray-900">
                {pointsData.goals.monthly.current} / {pointsData.goals.monthly.target}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full" 
                style={{ width: `${pointsData.goals.monthly.percentage}%` }}
              ></div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-gray-600">Meta Anual</span>
              <span className="text-sm font-medium text-gray-900">
                {pointsData.goals.yearly.current} / {pointsData.goals.yearly.target}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full" 
                style={{ width: `${pointsData.goals.yearly.percentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Earnings */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
          <Trophy className="h-4 w-4 mr-2" />
          Ganhos Recentes
        </h3>
        
        <div className="space-y-2">
          {pointsData.recentEarnings.slice(0, 3).map((earning, index) => (
            <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
              <div>
                <p className="text-sm text-gray-900">{earning.description}</p>
                <p className="text-xs text-gray-500">{new Date(earning.date).toLocaleDateString('pt-BR')}</p>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="h-3 w-3 text-yellow-500" />
                <span className="text-sm font-medium text-green-600">+{earning.points}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PointsDisplay;