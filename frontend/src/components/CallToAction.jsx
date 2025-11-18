import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Star, Users } from 'lucide-react';

const CallToAction = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Pronto para Fazer a
              <span className="block text-green-100">Diferença?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-green-100 mb-8 leading-relaxed">
              Junte-se a milhares de usuários que já estão contribuindo para um 
              planeta mais sustentável. Comece sua jornada de reciclagem hoje mesmo!
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start mb-2">
                  <Users className="h-5 w-5 text-green-100 mr-2" />
                  <span className="text-2xl font-bold text-white">15K+</span>
                </div>
                <p className="text-green-100 text-sm">Usuários Ativos</p>
              </div>
              
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start mb-2">
                  <Star className="h-5 w-5 text-green-100 mr-2" />
                  <span className="text-2xl font-bold text-white">4.8</span>
                </div>
                <p className="text-green-100 text-sm">Avaliação App Store</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-green-600 text-lg font-semibold rounded-lg hover:bg-gray-50 transition-colors group"
              >
                Cadastrar Grátis
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/download"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white text-lg font-semibold rounded-lg hover:bg-white hover:text-green-600 transition-colors"
              >
                <Download className="mr-2 h-5 w-5" />
                Baixar App
              </Link>
            </div>
          </div>

          {/* Right Content - Interactive Element */}
          <div className="relative">
            {/* Main Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-center">
                <div className="bg-white/20 w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4">
                  <Star className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-4">
                  Comece sua Jornada Verde
                </h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-green-100">
                    <div className="w-2 h-2 bg-green-300 rounded-full mr-3"></div>
                    <span className="text-sm">Cadastro gratuito em 2 minutos</span>
                  </div>
                  <div className="flex items-center text-green-100">
                    <div className="w-2 h-2 bg-green-300 rounded-full mr-3"></div>
                    <span className="text-sm">Ganhe pontos por cada reciclagem</span>
                  </div>
                  <div className="flex items-center text-green-100">
                    <div className="w-2 h-2 bg-green-300 rounded-full mr-3"></div>
                    <span className="text-sm">Impacto ambiental mensurável</span>
                  </div>
                </div>
                
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center w-full px-6 py-3 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Começar Agora
                </Link>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-emerald-300/20 rounded-full animate-pulse delay-1000"></div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8 border-t border-white/20">
          <div className="text-center">
            <p className="text-green-100 text-sm mb-4">
              Confiado por empresas e organizações em todo o país
            </p>
            
            {/* Mock Partner Logos */}
            <div className="flex items-center justify-center space-x-8 opacity-60">
              <div className="w-20 h-8 bg-white/20 rounded"></div>
              <div className="w-16 h-8 bg-white/20 rounded"></div>
              <div className="w-24 h-8 bg-white/20 rounded"></div>
              <div className="w-18 h-8 bg-white/20 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;