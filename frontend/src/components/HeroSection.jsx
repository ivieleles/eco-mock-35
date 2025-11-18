import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Recycle, Users } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Reciclagem
              <span className="text-green-600"> Inteligente</span>
              <br />
              para um
              <span className="text-emerald-600"> Futuro Sustentável</span>
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-gray-600 leading-relaxed">
              Transforme seus dispositivos eletrônicos antigos em uma oportunidade de 
              contribuir para o meio ambiente. Com o ReciclaTec, descarte consciente 
              e ganhe recompensas.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-3 bg-green-600 text-white text-lg font-semibold rounded-lg hover:bg-green-700 transition-colors group"
              >
                Começar Agora
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/features"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-green-600 text-green-600 text-lg font-semibold rounded-lg hover:bg-green-50 transition-colors"
              >
                Saiba Mais
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <Recycle className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900">50K+</div>
                <div className="text-sm text-gray-600">Dispositivos Reciclados</div>
              </div>
              
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <div className="bg-emerald-100 p-2 rounded-lg">
                    <Users className="h-6 w-6 text-emerald-600" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900">15K+</div>
                <div className="text-sm text-gray-600">Usuários Ativos</div>
              </div>
              
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Smartphone className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900">98%</div>
                <div className="text-sm text-gray-600">Satisfação</div>
              </div>
            </div>
          </div>

          {/* Right Content - App Preview */}
          <div className="relative">
            <div className="relative z-10">
              {/* Phone Mockup */}
              <div className="mx-auto w-64 h-[500px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl">
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden">
                  {/* Status Bar */}
                  <div className="bg-gray-50 h-12 flex items-center justify-center">
                    <div className="w-24 h-1 bg-gray-900 rounded-full"></div>
                  </div>
                  
                  {/* App Content */}
                  <div className="p-4 space-y-4">
                    <div className="text-center">
                      <div className="bg-green-600 w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-3">
                        <Recycle className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="font-bold text-lg">ReciclaTec</h3>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="bg-green-50 p-3 rounded-lg">
                        <div className="h-3 bg-green-200 rounded w-3/4 mb-2"></div>
                        <div className="h-2 bg-green-100 rounded w-1/2"></div>
                      </div>
                      
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <div className="h-3 bg-blue-200 rounded w-full mb-2"></div>
                        <div className="h-2 bg-blue-100 rounded w-2/3"></div>
                      </div>
                      
                      <div className="bg-emerald-50 p-3 rounded-lg">
                        <div className="h-3 bg-emerald-200 rounded w-5/6 mb-2"></div>
                        <div className="h-2 bg-emerald-100 rounded w-1/3"></div>
                      </div>
                    </div>
                    
                    <div className="pt-4">
                      <div className="bg-green-600 text-white p-3 rounded-lg text-center text-sm font-semibold">
                        Reciclar Agora
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-green-200 rounded-full opacity-30 animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-emerald-200 rounded-full opacity-40 animate-pulse delay-1000"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;