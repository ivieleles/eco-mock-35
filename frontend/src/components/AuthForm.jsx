import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Recycle, Mail, Lock, User, Phone } from 'lucide-react';
import { useValidation } from '../hooks/useValidation';

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    cpf: '',
    phone: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const { validateCPF, validateEmail, validatePassword, validatePhone } = useValidation();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'cpf') {
      // Format CPF with mask
      const formattedCPF = value
        .replace(/\D/g, '')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})/, '$1-$2')
        .replace(/(-\d{2})\d+?$/, '$1');
      
      setFormData(prev => ({ ...prev, [name]: formattedCPF }));
    } else if (name === 'phone') {
      // Format phone with mask
      const formattedPhone = value
        .replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2')
        .replace(/(-\d{4})\d+?$/, '$1');
      
      setFormData(prev => ({ ...prev, [name]: formattedPhone }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Client-side validation
    if (!validateEmail(formData.email)) {
      setIsLoading(false);
      return;
    }

    if (!validatePassword(formData.password)) {
      setIsLoading(false);
      return;
    }

    if (!isLogin) {
      if (!validateCPF(formData.cpf)) {
        setIsLoading(false);
        return;
      }

      if (!validatePhone(formData.phone)) {
        setIsLoading(false);
        return;
      }
    }

    try {
      // TODO: Connect to the backend API when ready.
      // const endpoint = isLogin ? '/auth/login' : '/auth/register';
      // const response = await fetch(`http://localhost:8000/api${endpoint}`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify(formData)
      // });
      // 
      // const data = await response.json();
      // 
      // if (response.ok) {
      //   localStorage.setItem('token', data.token);
      //   navigate('/dashboard');
      // } else {
      //   setError(data.message);
      // }

      // Mock successful authentication
      setTimeout(() => {
        console.log(`${isLogin ? 'Login' : 'Registro'} realizado com sucesso:`, formData);
        setIsLoading(false);
        // Mock redirect to dashboard
        // window.location.href = '/dashboard';
      }, 2000);
    } catch (error) {
      console.error('Erro na autenticação:', error);
      setIsLoading(false);
    }
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      email: '',
      password: '',
      name: '',
      cpf: '',
      phone: ''
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      {/* Header */}
      <div className="text-center mb-8">
        <Link to="/" className="inline-flex items-center space-x-2 mb-4">
          <div className="bg-green-600 p-2 rounded-lg">
            <Recycle className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-gray-900">ReciclaTec</span>
        </Link>
        
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          {isLogin ? 'Entrar' : 'Criar Conta'}
        </h2>
        <p className="text-gray-600">
          {isLogin 
            ? 'Acesse sua conta para continuar reciclando'
            : 'Junte-se à comunidade sustentável'
          }
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name field (only for register) */}
        {!isLogin && (
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Nome Completo
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="name"
                name="name"
                type="text"
                required={!isLogin}
                value={formData.name}
                onChange={handleInputChange}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Seu nome completo"
              />
            </div>
          </div>
        )}

        {/* Email field */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            E-mail
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="seu@email.com"
            />
          </div>
        </div>

        {/* CPF field (only for register) */}
        {!isLogin && (
          <div>
            <label htmlFor="cpf" className="block text-sm font-medium text-gray-700 mb-2">
              CPF
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="cpf"
                name="cpf"
                type="text"
                required={!isLogin}
                value={formData.cpf}
                onChange={handleInputChange}
                maxLength={14}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="000.000.000-00"
              />
            </div>
          </div>
        )}

        {/* Phone field (only for register) */}
        {!isLogin && (
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Telefone
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Phone className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="phone"
                name="phone"
                type="text"
                required={!isLogin}
                value={formData.phone}
                onChange={handleInputChange}
                maxLength={15}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="(11) 99999-9999"
              />
            </div>
          </div>
        )}

        {/* Password field */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
            Senha
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              required
              value={formData.password}
              onChange={handleInputChange}
              className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder={isLogin ? 'Sua senha' : 'Mínimo 8 caracteres'}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              ) : (
                <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              )}
            </button>
          </div>
        </div>

        {/* Forgot password (only for login) */}
        {isLogin && (
          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-sm text-green-600 hover:text-green-500"
            >
              Esqueceu sua senha?
            </Link>
          </div>
        )}

        {/* Submit button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              {isLogin ? 'Entrando...' : 'Criando conta...'}
            </div>
          ) : (
            isLogin ? 'Entrar' : 'Criar Conta'
          )}
        </button>
      </form>

      {/* Toggle auth mode */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}
          {' '}
          <button
            onClick={toggleAuthMode}
            className="font-medium text-green-600 hover:text-green-500"
          >
            {isLogin ? 'Criar conta' : 'Entrar'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthForm;