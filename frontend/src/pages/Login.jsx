import React from 'react';
import AuthForm from '../components/AuthForm';
import QRCodeDisplay from '../components/QRCodeDisplay';
import ValidationMessages from '../components/ValidationMessages';

const Login = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl w-full space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <AuthForm />
              <ValidationMessages />
            </div>
            <div className="hidden lg:block">
              <QRCodeDisplay />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;