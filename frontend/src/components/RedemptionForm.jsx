import React, { useState, useEffect } from 'react';
import { Gift, Star, ShoppingBag, CreditCard, Ticket, Coffee, Check, X, AlertCircle } from 'lucide-react';

const RedemptionForm = () => {
  const [availableRewards, setAvailableRewards] = useState([]);
  const [userPoints, setUserPoints] = useState(0);
  const [selectedReward, setSelectedReward] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [redeemSuccess, setRedeemSuccess] = useState(null);
  const [redeemError, setRedeemError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchRewards();
    fetchUserPoints();
  }, []);

  const fetchRewards = async () => {
    try {
      // TODO: Connect to the backend API when ready.
      // const response = await fetch('http://localhost:8000/api/rewards', {
      //   headers: {
      //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
      //     'Content-Type': 'application/json'
      //   }
      // });
      // const data = await response.json();
      // setAvailableRewards(data);

      // Mock rewards data
      setTimeout(() => {
        const mockRewards = [
          {
            id: '1',
            name: 'Vale-presente Amazon',
            description: 'Crédito de R$ 50,00 para compras na Amazon',
            pointsRequired: 500,
            category: 'voucher',
            image: null,
            availability: 'available',
            validityDays: 90,
            terms: 'Válido apenas para produtos vendidos pela Amazon. Não cumulativo com outras promoções.'
          },
          {
            id: '2',
            name: 'Desconto iFood',
            description: '20% de desconto em pedidos até R$ 50,00',
            pointsRequired: 200,
            category: 'food',
            image: null,
            availability: 'available',
            validityDays: 30,
            terms: 'Válido para primeira compra do mês. Desconto máximo de R$ 10,00.'
          },
          {
            id: '3',
            name: 'Frete grátis Mercado Livre',
            description: 'Frete grátis em compras acima de R$ 100,00',
            pointsRequired: 150,
            category: 'shipping',
            image: null,
            availability: 'available',
            validityDays: 60,
            terms: 'Válido apenas para produtos com frete por conta do vendedor.'
          },
          {
            id: '4',
            name: 'Café Starbucks',
            description: '1 bebida grande à sua escolha',
            pointsRequired: 300,
            category: 'food',
            image: null,
            availability: 'limited',
            validityDays: 15,
            terms: 'Válido em lojas participantes. Não inclui bebidas especiais ou sazonais.'
          },
          {
            id: '5',
            name: 'Spotify Premium',
            description: '1 mês gratuito do Spotify Premium',
            pointsRequired: 400,
            category: 'subscription',
            image: null,
            availability: 'available',
            validityDays: 7,
            terms: 'Válido apenas para novos usuários do Spotify Premium.'
          },
          {
            id: '6',
            name: 'Vale-presente Uber',
            description: 'Crédito de R$ 25,00 para viagens',
            pointsRequired: 250,
            category: 'transport',
            image: null,
            availability: 'available',
            validityDays: 45,
            terms: 'Válido para viagens em território nacional. Pode ser usado parcialmente.'
          }
        ];
        
        setAvailableRewards(mockRewards);
        setIsLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Erro ao carregar recompensas:', error);
      setIsLoading(false);
    }
  };

  const fetchUserPoints = async () => {
    try {
      // TODO: Connect to the backend API when ready.
      // const response = await fetch('http://localhost:8000/api/user/points', {
      //   headers: {
      //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
      //     'Content-Type': 'application/json'
      //   }
      // });
      // const data = await response.json();
      // setUserPoints(data.availablePoints);

      // Mock user points
      setUserPoints(2247);
    } catch (error) {
      console.error('Erro ao carregar pontos:', error);
    }
  };

  const handleRedemption = async (reward) => {
    if (userPoints < reward.pointsRequired) {
      setRedeemError('Pontos insuficientes para este resgate');
      return;
    }

    setIsRedeeming(true);
    setRedeemError(null);
    setSelectedReward(reward);

    try {
      // TODO: Connect to the backend API when ready.
      // const response = await fetch('http://localhost:8000/api/user/redeem', {
      //   method: 'POST',
      //   headers: {
      //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
      //     'Content-Type': 'application/json'
      //   },
      //   body: JSON.stringify({ rewardId: reward.id })
      // });
      // 
      // const data = await response.json();
      // 
      // if (response.ok) {
      //   setRedeemSuccess(data);
      //   setUserPoints(prev => prev - reward.pointsRequired);
      // } else {
      //   setRedeemError(data.message);
      // }

      // Mock successful redemption
      setTimeout(() => {
        const mockResult = {
          code: 'RT' + Math.random().toString(36).substr(2, 8).toUpperCase(),
          reward: reward,
          redeemedAt: new Date().toISOString(),
          expiresAt: new Date(Date.now() + reward.validityDays * 24 * 60 * 60 * 1000).toISOString()
        };
        
        setRedeemSuccess(mockResult);
        setUserPoints(prev => prev - reward.pointsRequired);
        setIsRedeeming(false);
        setSelectedReward(null);
      }, 2000);
    } catch (error) {
      console.error('Erro ao resgatar recompensa:', error);
      setRedeemError('Erro interno. Tente novamente mais tarde.');
      setIsRedeeming(false);
      setSelectedReward(null);
    }
  };

  const getRewardIcon = (category) => {
    switch (category) {
      case 'voucher':
        return <ShoppingBag className="h-5 w-5" />;
      case 'food':
        return <Coffee className="h-5 w-5" />;
      case 'transport':
        return <CreditCard className="h-5 w-5" />;
      case 'subscription':
        return <Ticket className="h-5 w-5" />;
      default:
        return <Gift className="h-5 w-5" />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'voucher':
        return 'bg-blue-100 text-blue-600';
      case 'food':
        return 'bg-orange-100 text-orange-600';
      case 'transport':
        return 'bg-purple-100 text-purple-600';
      case 'subscription':
        return 'bg-green-100 text-green-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const filteredRewards = selectedCategory === 'all' 
    ? availableRewards 
    : availableRewards.filter(reward => reward.category === selectedCategory);

  const closeSuccessModal = () => {
    setRedeemSuccess(null);
  };

  const closeErrorModal = () => {
    setRedeemError(null);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-40 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-4">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-full mb-3"></div>
                <div className="h-8 bg-gray-200 rounded w-24"></div>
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
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Resgate de Pontos</h2>
          <p className="text-sm text-gray-600 mt-1">
            Você tem <span className="font-semibold text-green-600">{userPoints.toLocaleString('pt-BR')}</span> pontos disponíveis
          </p>
        </div>
        
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="all">Todas as categorias</option>
          <option value="voucher">Vale-presente</option>
          <option value="food">Alimentação</option>
          <option value="transport">Transporte</option>
          <option value="subscription">Assinaturas</option>
        </select>
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredRewards.map((reward) => {
          const canRedeem = userPoints >= reward.pointsRequired;
          const isCurrentlyRedeeming = isRedeeming && selectedReward?.id === reward.id;
          
          return (
            <div
              key={reward.id}
              className={`border rounded-lg p-4 transition-all ${
                canRedeem ? 'border-gray-200 hover:shadow-md' : 'border-gray-100 bg-gray-50'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${getCategoryColor(reward.category)}`}>
                    {getRewardIcon(reward.category)}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className={`font-semibold ${canRedeem ? 'text-gray-900' : 'text-gray-500'}`}>
                      {reward.name}
                    </h3>
                    <p className={`text-sm mt-1 ${canRedeem ? 'text-gray-600' : 'text-gray-400'}`}>
                      {reward.description}
                    </p>
                  </div>
                </div>
                
                {reward.availability === 'limited' && (
                  <span className="inline-flex px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
                    Limitado
                  </span>
                )}
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className={`font-semibold ${canRedeem ? 'text-green-600' : 'text-gray-400'}`}>
                    {reward.pointsRequired.toLocaleString('pt-BR')} pontos
                  </span>
                </div>
                
                <button
                  onClick={() => handleRedemption(reward)}
                  disabled={!canRedeem || isRedeeming}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    canRedeem && !isRedeeming
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {isCurrentlyRedeeming ? (
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Resgatando...</span>
                    </div>
                  ) : canRedeem ? (
                    'Resgatar'
                  ) : (
                    'Pontos insuficientes'
                  )}
                </button>
              </div>
              
              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-500">
                  Válido por {reward.validityDays} dias • {reward.terms}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {filteredRewards.length === 0 && (
        <div className="text-center py-8">
          <Gift className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">Nenhuma recompensa disponível nesta categoria</p>
        </div>
      )}

      {/* Success Modal */}
      {redeemSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-green-100 p-2 rounded-full">
                <Check className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Resgate realizado!</h3>
            </div>
            
            <div className="space-y-3 mb-6">
              <div>
                <p className="text-sm text-gray-600">Recompensa:</p>
                <p className="font-medium text-gray-900">{redeemSuccess.reward.name}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Código do resgate:</p>
                <p className="font-mono text-lg font-bold text-green-600">{redeemSuccess.code}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Válido até:</p>
                <p className="font-medium text-gray-900">
                  {new Date(redeemSuccess.expiresAt).toLocaleDateString('pt-BR')}
                </p>
              </div>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3 mb-4">
              <p className="text-sm text-yellow-800">
                Salve este código! Ele será necessário para utilizar sua recompensa.
              </p>
            </div>
            
            <button
              onClick={closeSuccessModal}
              className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              Entendi
            </button>
          </div>
        </div>
      )}

      {/* Error Modal */}
      {redeemError && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-red-100 p-2 rounded-full">
                <AlertCircle className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Erro no resgate</h3>
            </div>
            
            <p className="text-gray-600 mb-6">{redeemError}</p>
            
            <button
              onClick={closeErrorModal}
              className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RedemptionForm;