import React, { useState, useEffect } from 'react';
import { QrCode, Smartphone, Download, RefreshCw } from 'lucide-react';

const QRCodeDisplay = () => {
  const [qrCode, setQrCode] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [appStats, setAppStats] = useState({
    downloads: '50K+',
    rating: '4.8',
    users: '15K+'
  });

  // Generate mock QR code
  useEffect(() => {
    const generateQRCode = () => {
      setIsLoading(true);
      
      // TODO: Connect to QR code generation API when ready.
      // const response = await fetch('http://localhost:8000/api/qr/generate', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({ url: 'https://app.reciclatec.com/download' })
      // });
      // 
      // const data = await response.json();
      // setQrCode(data.qrCodeUrl);
      
      // Mock QR code generation
      setTimeout(() => {
        setQrCode('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2ZmZiIvPgogIDxnIGZpbGw9IiMwMDAiPgogICAgPHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiLz4KICAgIDxyZWN0IHg9IjMwIiB5PSIxMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIi8+CiAgICA8cmVjdCB4PSI1MCIgeT0iMTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIvPgogICAgPHJlY3QgeD0iMTAiIHk9IjMwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiLz4KICAgIDxyZWN0IHg9IjUwIiB5PSIzMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIi8+CiAgICA8cmVjdCB4PSIxMCIgeT0iNTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIvPgogICAgPHJlY3QgeD0iMzAiIHk9IjUwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiLz4KICAgIDxyZWN0IHg9IjUwIiB5PSI1MCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIi8+CiAgPC9nPgo8L3N2Zz4K');
        setIsLoading(false);
      }, 1500);
    };

    generateQRCode();
  }, []);

  const handleRefreshQR = () => {
    setQrCode('');
    setIsLoading(true);
    
    setTimeout(() => {
      setQrCode('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2ZmZiIvPgogIDxnIGZpbGw9IiMwMDAiPgogICAgPHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiLz4KICAgIDxyZWN0IHg9IjMwIiB5PSIxMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIi8+CiAgICA8cmVjdCB4PSI1MCIgeT0iMTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIvPgogICAgPHJlY3QgeD0iMTAiIHk9IjMwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiLz4KICAgIDxyZWN0IHg9IjUwIiB5PSIzMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIi8+CiAgICA8cmVjdCB4PSIxMCIgeT0iNTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIvPgogICAgPHJlY3QgeD0iMzAiIHk9IjUwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiLz4KICAgIDxyZWN0IHg9IjUwIiB5PSI1MCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIi8+CiAgPC9nPgo8L3N2Zz4K');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-8 h-full">
      <div className="text-center mb-8">
        <div className="bg-green-600 w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4">
          <Smartphone className="h-8 w-8 text-white" />
        </div>
        
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Baixe nosso App
        </h3>
        <p className="text-gray-600">
          Escaneie o QR Code para baixar o ReciclaTec no seu smartphone
        </p>
      </div>

      {/* QR Code Display */}
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-lg font-semibold text-gray-900">QR Code</h4>
          <button
            onClick={handleRefreshQR}
            className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
          >
            <RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
        
        <div className="flex justify-center">
          {isLoading ? (
            <div className="w-48 h-48 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <QrCode className="h-12 w-12 text-gray-400 mx-auto mb-2 animate-pulse" />
                <p className="text-gray-500 text-sm">Gerando QR Code...</p>
              </div>
            </div>
          ) : (
            <div className="w-48 h-48 bg-gray-50 rounded-lg p-4 flex items-center justify-center">
              {qrCode ? (
                <img 
                  src={qrCode} 
                  alt="QR Code para download do app" 
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="text-center">
                  <QrCode className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500 text-sm">QR Code não disponível</p>
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="text-center mt-4">
          <p className="text-sm text-gray-600 mb-3">
            Ou baixe diretamente das lojas:
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button className="flex items-center justify-center px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
              <Download className="h-4 w-4 mr-2" />
              <span className="text-sm font-medium">App Store</span>
            </button>
            
            <button className="flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <Download className="h-4 w-4 mr-2" />
              <span className="text-sm font-medium">Google Play</span>
            </button>
          </div>
        </div>
      </div>

      {/* App Statistics */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h4 className="text-lg font-semibold text-gray-900 mb-4 text-center">
          Estatísticas do App
        </h4>
        
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {appStats.downloads}
            </div>
            <div className="text-xs text-gray-600">Downloads</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-500 mb-1">
              {appStats.rating}
            </div>
            <div className="text-xs text-gray-600">Avaliação</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {appStats.users}
            </div>
            <div className="text-xs text-gray-600">Usuários</div>
          </div>
        </div>
      </div>

      {/* Features List */}
      <div className="mt-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-3">
          No app você pode:
        </h4>
        
        <ul className="space-y-2">
          <li className="flex items-center text-sm text-gray-700">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
            Escanear dispositivos para reciclagem
          </li>
          <li className="flex items-center text-sm text-gray-700">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
            Encontrar pontos de coleta próximos
          </li>
          <li className="flex items-center text-sm text-gray-700">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
            Ganhar recompensas por reciclagem
          </li>
          <li className="flex items-center text-sm text-gray-700">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
            Acompanhar seu impacto ambiental
          </li>
        </ul>
      </div>
    </div>
  );
};

export default QRCodeDisplay;