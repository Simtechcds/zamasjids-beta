import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { WelcomeHeader } from '@/components/WelcomeHeader';
import { MasjidSection } from '@/components/MasjidSection';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Clock, MapPin, Heart, Search } from 'lucide-react';

const Welcome = () => {
  const navigate = useNavigate();

  // Background images state - same as in Index.tsx
  const defaultImages = [
    '/lovable-uploads/8deb0f12-7736-449e-b0e8-f41b6c03051a.png',
    '/lovable-uploads/f61032b9-dfe3-422a-a226-ed9086a8f72e.png',
    '/lovable-uploads/2818c1f9-e0ff-409b-9d71-fd32e78b0a51.png',
    '/lovable-uploads/675e05e6-86e5-4eaf-a722-21feb012b7c9.png',
    '/lovable-uploads/30e5484e-0aaf-406f-8aa4-76e8c3994bcd.png',
    '/lovable-uploads/452f898f-22cb-4cfc-9bd9-1c9390fb6bfc.png'
  ];

  const [backgroundImages, setBackgroundImages] = useState(defaultImages);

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
    <div className="min-h-screen bg-slate-950 text-white">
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

      {/* Welcome Section */}
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 text-slate-800">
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

      {/* Masjid Section - moved from Index.tsx */}
      <div data-masjid-section>
        <MasjidSection 
          backgroundImages={backgroundImages} 
          setBackgroundImages={setBackgroundImages}
          onTimeBlockClick={(prayer, time) => {
            // Handle time block selection from masjid section
            console.log('Time block selected:', prayer, time);
          }}
        />
      </div>

      {/* Footer - moved from Index.tsx */}
      <Footer />
    </div>
  );
};

export default Welcome;