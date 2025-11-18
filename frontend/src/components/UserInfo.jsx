import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, Calendar, Edit, Save, X } from 'lucide-react';

const UserInfo = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [editData, setEditData] = useState({});

  // Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // TODO: Connect to the backend API when ready.
        // const response = await fetch('http://localhost:8000/api/user/profile', {
        //   headers: {
        //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
        //     'Content-Type': 'application/json'
        //   }
        // });
        // const userData = await response.json();
        // setUser(userData);

        // Mock user data
        setTimeout(() => {
          const mockUser = {
            id: '12345',
            name: 'João Silva Santos',
            email: 'joao@email.com',
            phone: '(11) 99999-9999',
            cpf: '123.456.789-00',
            joinDate: '2023-06-15',
            avatar: null,
            level: 'Reciclador Expert',
            badges: ['Primeiro Recicle', 'Eco Warrior', '100 Dispositivos']
          };
          setUser(mockUser);
          setEditData(mockUser);
          setIsLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Erro ao carregar dados do usuário:', error);
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
    setEditData(user);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData(user);
  };

  const handleSave = async () => {
    setIsLoading(true);
    
    try {
      // TODO: Connect to the backend API when ready.
      // const response = await fetch('http://localhost:8000/api/user/profile', {
      //   method: 'PUT',
      //   headers: {
      //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
      //     'Content-Type': 'application/json'
      //   },
      //   body: JSON.stringify(editData)
      // });
      // 
      // if (response.ok) {
      //   const updatedUser = await response.json();
      //   setUser(updatedUser);
      //   setIsEditing(false);
      // }

      // Mock save
      setTimeout(() => {
        setUser(editData);
        setIsEditing(false);
        setIsLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Erro ao salvar dados:', error);
      setIsLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  if (isLoading && !user) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="animate-pulse">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-32"></div>
              <div className="h-3 bg-gray-200 rounded w-24"></div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <p className="text-gray-500 text-center">Erro ao carregar dados do usuário</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Informações Pessoais</h2>
        {!isEditing ? (
          <button
            onClick={handleEdit}
            className="flex items-center space-x-2 text-green-600 hover:text-green-700 transition-colors"
          >
            <Edit className="h-4 w-4" />
            <span className="text-sm font-medium">Editar</span>
          </button>
        ) : (
          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              disabled={isLoading}
              className="flex items-center space-x-1 px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              <span className="text-sm">Salvar</span>
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center space-x-1 px-3 py-1 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              <X className="h-4 w-4" />
              <span className="text-sm">Cancelar</span>
            </button>
          </div>
        )}
      </div>

      {/* Avatar and Basic Info */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="relative">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            {user.avatar ? (
              <img src={user.avatar} alt="Avatar" className="w-16 h-16 rounded-full object-cover" />
            ) : (
              <User className="h-8 w-8 text-green-600" />
            )}
          </div>
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
          <p className="text-green-600 font-medium">{user.level}</p>
          <p className="text-sm text-gray-500">Membro desde {new Date(user.joinDate).toLocaleDateString('pt-BR')}</p>
        </div>
      </div>

      {/* Detailed Information */}
      <div className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
          {isEditing ? (
            <input
              type="text"
              value={editData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          ) : (
            <div className="flex items-center space-x-2 text-gray-900">
              <User className="h-4 w-4 text-gray-400" />
              <span>{user.name}</span>
            </div>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
          {isEditing ? (
            <input
              type="email"
              value={editData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          ) : (
            <div className="flex items-center space-x-2 text-gray-900">
              <Mail className="h-4 w-4 text-gray-400" />
              <span>{user.email}</span>
            </div>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
          {isEditing ? (
            <input
              type="tel"
              value={editData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          ) : (
            <div className="flex items-center space-x-2 text-gray-900">
              <Phone className="h-4 w-4 text-gray-400" />
              <span>{user.phone}</span>
            </div>
          )}
        </div>

        {/* Join Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Membro desde</label>
          <div className="flex items-center space-x-2 text-gray-900">
            <Calendar className="h-4 w-4 text-gray-400" />
            <span>{new Date(user.joinDate).toLocaleDateString('pt-BR')}</span>
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Conquistas</label>
        <div className="flex flex-wrap gap-2">
          {user.badges.map((badge, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserInfo;