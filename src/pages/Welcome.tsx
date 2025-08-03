import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { WelcomeHeader } from '@/components/WelcomeHeader';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Clock, MapPin, Heart, Search } from 'lucide-react';

const Welcome = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Clock className="w-8 h-8 text-amber-500" />,
      title: "Accurate Prayer Times",
      description: "Get precise Salaah times for all regions across Zambia, updated daily for your convenience."
    },
    {
      icon: <MapPin className="w-8 h-8 text-blue-500" />,
      title: "Multiple Locations",
      description: "Access prayer times for masjids in Lusaka, Chipata, Kabwe, Livingstone, and many more cities."
    },
    {
      icon: <Heart className="w-8 h-8 text-red-500" />,
      title: "Save Favorites",
      description: "Bookmark your preferred masjids and access them quickly from your personalized favorites list."
    },
    {
      icon: <Search className="w-8 h-8 text-green-500" />,
      title: "Smart Search",
      description: "Find masjids by name, location, or prayer times with our powerful search functionality."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation Button */}
      <div className="fixed top-6 left-6 z-50">
        <Button
          onClick={() => navigate('/')}
          variant="outline"
          className="bg-white/90 backdrop-blur-md border-white/30 text-slate-700 hover:bg-white hover:text-slate-800 shadow-lg"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Times
        </Button>
      </div>

      <div className="container mx-auto px-4 py-16">
        <WelcomeHeader />
        
        {/* Features Grid */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-200"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-amber-50 rounded-2xl p-8 border border-amber-200">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-slate-600 mb-6 max-w-2xl mx-auto">
              Join thousands of Muslims across Zambia who rely on our platform for accurate, timely prayer information.
            </p>
            <Button 
              onClick={() => navigate('/')}
              className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-3 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              View Masjid Times
            </Button>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-2xl font-bold text-amber-500 mb-2">25+</div>
            <div className="text-slate-600">Masjids Listed</div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-2xl font-bold text-blue-500 mb-2">10+</div>
            <div className="text-slate-600">Cities Covered</div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-2xl font-bold text-green-500 mb-2">Daily</div>
            <div className="text-slate-600">Updates</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;