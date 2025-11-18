import React from 'react';
import { Smartphone, MapPin, Gift, BarChart3, Shield, Zap } from 'lucide-react';

const FeatureCards = () => {
  const features = [
    {
      icon: Smartphone,
      title: 'Identificação Inteligente',
      description: 'Escaneie ou fotografe seus dispositivos para identificação automática e avaliação de valor de reciclagem.',
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      icon: MapPin,
      title: 'Pontos de Coleta',
      description: 'Encontre facilmente pontos de coleta próximos a você com nossa localização em tempo real.',
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
    },
    {
      icon: Gift,
      title: 'Sistema de Recompensas',
      description: 'Ganhe pontos por cada dispositivo reciclado e troque por descontos e prêmios exclusivos.',
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
    },
    {
      icon: BarChart3,
      title: 'Impacto Ambiental',
      description: 'Acompanhe seu impacto positivo no meio ambiente com relatórios detalhados e estatísticas.',
      color: 'bg-emerald-500',
      bgColor: 'bg-emerald-50',
    },
    {
      icon: Shield,
      title: 'Descarte Seguro',
      description: 'Garantia de descarte ambientalmente correto seguindo todas as normas de sustentabilidade.',
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Zap,
      title: 'Processo Rápido',
      description: 'Reciclagem rápida e eficiente com processo simplificado em poucos cliques.',
      color: 'bg-yellow-500',
      bgColor: 'bg-yellow-50',
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Funcionalidades
            <span className="text-green-600"> Principais</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Descubra como o ReciclaTec torna a reciclagem de dispositivos eletrônicos 
            simples, rewarding e ambientalmente responsável.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100 group hover:border-green-200"
              >
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${feature.bgColor} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className={`h-6 w-6 ${feature.color.replace('bg-', 'text-')}`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect Line */}
                <div className="mt-4 w-0 h-1 bg-green-600 group-hover:w-12 transition-all duration-300 rounded"></div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            <Zap className="h-4 w-4 mr-2" />
            Mais de 50.000 dispositivos já foram reciclados com sucesso!
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;