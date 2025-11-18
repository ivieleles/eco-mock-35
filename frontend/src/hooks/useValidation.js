import { useState } from 'react';

export const useValidation = () => {
  const [errors, setErrors] = useState({});

  const validateCPF = (cpf) => {
    // Remove formatting
    const cleanCPF = cpf.replace(/[^\d]/g, '');
    
    // Check if CPF has 11 digits
    if (cleanCPF.length !== 11) {
      setErrors(prev => ({ ...prev, cpf: 'CPF deve ter 11 dígitos' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('error', 'CPF Inválido', 'CPF deve conter exatamente 11 dígitos');
      }
      return false;
    }

    // Check if all digits are the same
    if (/^(\d)\1{10}$/.test(cleanCPF)) {
      setErrors(prev => ({ ...prev, cpf: 'CPF inválido' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('error', 'CPF Inválido', 'CPF não pode conter todos os dígitos iguais');
      }
      return false;
    }

    // Validate CPF algorithm
    let sum = 0;
    let remainder;

    // Validate first digit
    for (let i = 1; i <= 9; i++) {
      sum += parseInt(cleanCPF.substring(i - 1, i)) * (11 - i);
    }
    
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cleanCPF.substring(9, 10))) {
      setErrors(prev => ({ ...prev, cpf: 'CPF inválido' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('error', 'CPF Inválido', 'O CPF informado não é válido');
      }
      return false;
    }

    // Validate second digit
    sum = 0;
    for (let i = 1; i <= 10; i++) {
      sum += parseInt(cleanCPF.substring(i - 1, i)) * (12 - i);
    }
    
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cleanCPF.substring(10, 11))) {
      setErrors(prev => ({ ...prev, cpf: 'CPF inválido' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('error', 'CPF Inválido', 'O CPF informado não é válido');
      }
      return false;
    }

    // CPF is valid
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors.cpf;
      return newErrors;
    });
    
    return true;
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
      setErrors(prev => ({ ...prev, email: 'E-mail é obrigatório' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('error', 'E-mail Obrigatório', 'Por favor, informe seu e-mail');
      }
      return false;
    }
    
    if (!emailRegex.test(email)) {
      setErrors(prev => ({ ...prev, email: 'E-mail inválido' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('error', 'E-mail Inválido', 'Por favor, informe um e-mail válido');
      }
      return false;
    }
    
    // Email is valid
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors.email;
      return newErrors;
    });
    
    return true;
  };

  const validatePassword = (password) => {
    if (!password) {
      setErrors(prev => ({ ...prev, password: 'Senha é obrigatória' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('error', 'Senha Obrigatória', 'Por favor, informe uma senha');
      }
      return false;
    }
    
    if (password.length < 8) {
      setErrors(prev => ({ ...prev, password: 'Senha deve ter no mínimo 8 caracteres' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('error', 'Senha Muito Curta', 'A senha deve conter pelo menos 8 caracteres');
      }
      return false;
    }
    
    // Check for at least one number
    if (!/\d/.test(password)) {
      setErrors(prev => ({ ...prev, password: 'Senha deve conter pelo menos um número' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('error', 'Senha Fraca', 'A senha deve conter pelo menos um número');
      }
      return false;
    }
    
    // Check for at least one letter
    if (!/[a-zA-Z]/.test(password)) {
      setErrors(prev => ({ ...prev, password: 'Senha deve conter pelo menos uma letra' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('error', 'Senha Fraca', 'A senha deve conter pelo menos uma letra');
      }
      return false;
    }
    
    // Password is valid
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors.password;
      return newErrors;
    });
    
    return true;
  };

  const validatePhone = (phone) => {
    // Remove formatting
    const cleanPhone = phone.replace(/[^\d]/g, '');
    
    if (!phone) {
      setErrors(prev => ({ ...prev, phone: 'Telefone é obrigatório' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('error', 'Telefone Obrigatório', 'Por favor, informe seu telefone');
      }
      return false;
    }
    
    if (cleanPhone.length !== 11) {
      setErrors(prev => ({ ...prev, phone: 'Telefone deve ter 11 dígitos' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('error', 'Telefone Inválido', 'Telefone deve conter 11 dígitos (DDD + número)');
      }
      return false;
    }
    
    // Check if it starts with valid DDD (11-99)
    const ddd = parseInt(cleanPhone.substring(0, 2));
    if (ddd < 11 || ddd > 99) {
      setErrors(prev => ({ ...prev, phone: 'DDD inválido' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('error', 'DDD Inválido', 'Por favor, informe um DDD válido');
      }
      return false;
    }
    
    // Check if mobile number starts with 9
    const firstDigit = parseInt(cleanPhone.substring(2, 3));
    if (firstDigit !== 9) {
      setErrors(prev => ({ ...prev, phone: 'Número de celular deve começar com 9' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('warning', 'Formato do Telefone', 'Números de celular devem começar com 9');
      }
    }
    
    // Phone is valid
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors.phone;
      return newErrors;
    });
    
    return true;
  };

  const validateName = (name) => {
    if (!name || name.trim().length === 0) {
      setErrors(prev => ({ ...prev, name: 'Nome é obrigatório' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('error', 'Nome Obrigatório', 'Por favor, informe seu nome completo');
      }
      return false;
    }
    
    if (name.trim().length < 2) {
      setErrors(prev => ({ ...prev, name: 'Nome deve ter pelo menos 2 caracteres' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('error', 'Nome Muito Curto', 'Nome deve ter pelo menos 2 caracteres');
      }
      return false;
    }
    
    // Check if name has at least first and last name
    const nameParts = name.trim().split(' ').filter(part => part.length > 0);
    if (nameParts.length < 2) {
      setErrors(prev => ({ ...prev, name: 'Por favor, informe nome e sobrenome' }));
      if (window.addValidationMessage) {
        window.addValidationMessage('warning', 'Nome Incompleto', 'Por favor, informe seu nome completo (nome e sobrenome)');
      }
    }
    
    // Name is valid
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors.name;
      return newErrors;
    });
    
    return true;
  };

  const clearErrors = () => {
    setErrors({});
  };

  const hasErrors = () => {
    return Object.keys(errors).length > 0;
  };

  return {
    validateCPF,
    validateEmail,
    validatePassword,
    validatePhone,
    validateName,
    errors,
    clearErrors,
    hasErrors
  };
};