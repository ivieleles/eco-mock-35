import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle, X, Info } from 'lucide-react';

const ValidationMessages = () => {
  const [messages, setMessages] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  // Mock validation messages for demonstration
  useEffect(() => {
    const mockMessages = [
      {
        id: 1,
        type: 'info',
        title: 'Dica de Segurança',
        message: 'Nunca compartilhe sua senha com terceiros. O ReciclaTec nunca solicitará sua senha por email ou telefone.',
        timestamp: Date.now(),
        persistent: true
      }
    ];
    
    setMessages(mockMessages);
    setIsVisible(true);
  }, []);

  const addMessage = (type, title, message, persistent = false) => {
    const newMessage = {
      id: Date.now(),
      type,
      title,
      message,
      timestamp: Date.now(),
      persistent
    };
    
    setMessages(prev => [newMessage, ...prev]);
    setIsVisible(true);
    
    if (!persistent) {
      setTimeout(() => {
        removeMessage(newMessage.id);
      }, 5000);
    }
  };

  const removeMessage = (id) => {
    setMessages(prev => prev.filter(msg => msg.id !== id));
  };

  const getMessageIcon = (type) => {
    switch (type) {
      case 'error':
        return <AlertCircle className="h-5 w-5" />;
      case 'success':
        return <CheckCircle className="h-5 w-5" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5" />;
      case 'info':
      default:
        return <Info className="h-5 w-5" />;
    }
  };

  const getMessageStyles = (type) => {
    switch (type) {
      case 'error':
        return {
          container: 'bg-red-50 border-red-200',
          icon: 'text-red-500',
          title: 'text-red-800',
          message: 'text-red-700',
          button: 'text-red-500 hover:text-red-700'
        };
      case 'success':
        return {
          container: 'bg-green-50 border-green-200',
          icon: 'text-green-500',
          title: 'text-green-800',
          message: 'text-green-700',
          button: 'text-green-500 hover:text-green-700'
        };
      case 'warning':
        return {
          container: 'bg-yellow-50 border-yellow-200',
          icon: 'text-yellow-500',
          title: 'text-yellow-800',
          message: 'text-yellow-700',
          button: 'text-yellow-500 hover:text-yellow-700'
        };
      case 'info':
      default:
        return {
          container: 'bg-blue-50 border-blue-200',
          icon: 'text-blue-500',
          title: 'text-blue-800',
          message: 'text-blue-700',
          button: 'text-blue-500 hover:text-blue-700'
        };
    }
  };

  // Expose addMessage function globally for form validation
  window.addValidationMessage = addMessage;

  if (messages.length === 0) {
    return null;
  }

  return (
    <div className={`mt-4 space-y-3 transition-all duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {messages.map((message) => {
        const styles = getMessageStyles(message.type);
        
        return (
          <div
            key={message.id}
            className={`rounded-lg border p-4 ${styles.container} animate-in slide-in-from-top-2 duration-300`}
          >
            <div className="flex items-start">
              <div className={`${styles.icon} mr-3 mt-0.5`}>
                {getMessageIcon(message.type)}
              </div>
              
              <div className="flex-1">
                <h4 className={`text-sm font-semibold ${styles.title} mb-1`}>
                  {message.title}
                </h4>
                <p className={`text-sm ${styles.message}`}>
                  {message.message}
                </p>
                
                {message.type === 'error' && (
                  <div className="mt-2">
                    <button
                      onClick={() => window.location.reload()}
                      className="text-sm font-medium text-red-600 hover:text-red-800 underline"
                    >
                      Tentar novamente
                    </button>
                  </div>
                )}
              </div>
              
              <button
                onClick={() => removeMessage(message.id)}
                className={`${styles.button} transition-colors`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Custom hook for validation
export const useValidationMessages = () => {
  const showError = (title, message) => {
    if (window.addValidationMessage) {
      window.addValidationMessage('error', title, message);
    }
  };

  const showSuccess = (title, message) => {
    if (window.addValidationMessage) {
      window.addValidationMessage('success', title, message);
    }
  };

  const showWarning = (title, message) => {
    if (window.addValidationMessage) {
      window.addValidationMessage('warning', title, message);
    }
  };

  const showInfo = (title, message) => {
    if (window.addValidationMessage) {
      window.addValidationMessage('info', title, message);
    }
  };

  return {
    showError,
    showSuccess,
    showWarning,
    showInfo
  };
};

export default ValidationMessages;