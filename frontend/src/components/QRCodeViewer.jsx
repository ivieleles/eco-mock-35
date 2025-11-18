import React, { useState, useEffect } from 'react';
import { QrCode, Download, RefreshCw, Share2, Copy, Check } from 'lucide-react';

const QRCodeViewer = () => {
  const [qrCode, setQrCode] = useState(null);
  const [userQRData, setUserQRData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  useEffect(() => {
    fetchUserQRCode();
  }, []);

  const fetchUserQRCode = async () => {
    setIsLoading(true);
    
    try {
      // TODO: Connect to the backend API when ready.
      // const response = await fetch('http://localhost:8000/api/user/qrcode', {
      //   headers: {
      //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
      //     'Content-Type': 'application/json'
      //   }
      // });
      // const data = await response.json();
      // setQrCode(data.qrCodeUrl);
      // setUserQRData(data);

      // Mock QR code data
      setTimeout(() => {
        const mockQRData = {
          userId: '12345',
          qrCodeUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2ZmZiIvPgogIDxnIGZpbGw9IiMwMDAiPgogICAgPHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiLz4KICAgIDxyZWN0IHg9IjMwIiB5PSIxMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIi8+CiAgICA8cmVjdCB4PSI1MCIgeT0iMTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIvPgogICAgPHJlY3QgeD0iMTAiIHk9IjMwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiLz4KICAgIDxyZWN0IHg9IjUwIiB5PSIzMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIi8+CiAgICA8cmVjdCB4PSIxMCIgeT0iNTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIvPgogICAgPHJlY3QgeD0iMzAiIHk9IjUwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiLz4KICAgIDxyZWN0IHg9IjUwIiB5PSI1MCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIi8+CiAgPC9nPgo8L3N2Zz4K',
          shareUrl: 'https://reciclatec.com/user/12345',
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          scanCount: 23
        };
        
        setQrCode(mockQRData.qrCodeUrl);
        setUserQRData(mockQRData);
        setIsLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Erro ao carregar QR Code:', error);
      setIsLoading(false);
    }
  };

  const handleRefreshQR = async () => {
    setQrCode(null);
    await fetchUserQRCode();
  };

  const handleDownload = () => {
    if (!qrCode) return;
    
    const link = document.createElement('a');
    link.href = qrCode;
    link.download = 'meu-qrcode-reciclatec.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyUrl = async () => {
    if (!userQRData?.shareUrl) return;
    
    try {
      await navigator.clipboard.writeText(userQRData.shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Erro ao copiar URL:', error);
    }
  };

  const handleShare = async () => {
    if (!userQRData?.shareUrl) return;
    
    setIsSharing(true);
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Meu perfil ReciclaTec',
          text: 'Confira meu perfil na plataforma de reciclagem ReciclaTec!',
          url: userQRData.shareUrl
        });
      } catch (error) {
        console.error('Erro ao compartilhar:', error);
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      await handleCopyUrl();
    }
    
    setIsSharing(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900">Meu QR Code</h2>
        <button
          onClick={handleRefreshQR}
          disabled={isLoading}
          className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* QR Code Display */}
      <div className="text-center mb-6">
        {isLoading ? (
          <div className="w-48 h-48 mx-auto bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <QrCode className="h-12 w-12 text-gray-400 mx-auto mb-2 animate-pulse" />
              <p className="text-gray-500 text-sm">Carregando QR Code...</p>
            </div>
          </div>
        ) : qrCode ? (
          <div className="w-48 h-48 mx-auto bg-white border-2 border-gray-200 rounded-lg p-4">
            <img 
              src={qrCode} 
              alt="QR Code do usuário" 
              className="w-full h-full object-contain"
            />
          </div>
        ) : (
          <div className="w-48 h-48 mx-auto bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <QrCode className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500 text-sm">QR Code não disponível</p>
              <button
                onClick={handleRefreshQR}
                className="mt-2 text-green-600 hover:text-green-700 text-sm font-medium"
              >
                Tentar novamente
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Info */}
      {userQRData && (
        <div className="mb-6">
          <p className="text-sm text-gray-600 text-center mb-2">
            Use este QR Code para compartilhar seu perfil ou facilitar transações de reciclagem.
          </p>
          
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-lg font-semibold text-green-600">{userQRData.scanCount}</p>
              <p className="text-xs text-gray-500">Escaneamentos</p>
            </div>
            <div>
              <p className="text-lg font-semibold text-blue-600">
                {new Date(userQRData.expiresAt).toLocaleDateString('pt-BR')}
              </p>
              <p className="text-xs text-gray-500">Expira em</p>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handleDownload}
          disabled={!qrCode}
          className="flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Download className="h-4 w-4" />
          <span className="text-sm font-medium">Baixar</span>
        </button>
        
        <button
          onClick={handleShare}
          disabled={!userQRData || isSharing}
          className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Share2 className="h-4 w-4" />
          <span className="text-sm font-medium">Compartilhar</span>
        </button>
      </div>

      {/* Copy URL */}
      {userQRData && (
        <div className="mt-4">
          <label className="block text-xs font-medium text-gray-700 mb-1">Link do perfil</label>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={userQRData.shareUrl}
              readOnly
              className="flex-1 px-3 py-2 text-xs bg-gray-50 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"
            />
            <button
              onClick={handleCopyUrl}
              className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors"
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-600" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QRCodeViewer;