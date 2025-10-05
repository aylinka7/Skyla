import { Button } from "./ui/button";
import { Cloud, Sun } from "lucide-react";
import backgroundImage from 'figma:asset/c5a2ae1cce4e1e09663dfc33521987034c576310.png';

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

export function WelcomeScreen({ onGetStarted }: WelcomeScreenProps) {
  return (
    <div className="h-full flex flex-col relative overflow-hidden">
      {/* Background with sky gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-100 via-blue-50 to-white"></div>
      
      {/* Background image */}
      <div className="absolute inset-0 opacity-50">
        <img 
          src={backgroundImage}
          alt="Beautiful sky with clouds and ocean"
          className="w-full h-full object-cover"
          style={{ filter: 'blur(2px)' }}
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-8 text-center">
        {/* Logo area */}
        <div className="mb-8">
          <div className="relative mb-4">
            <div className="w-24 h-24 mx-auto rounded-3xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, #006C84, #005a70)' }}>
              <Sun className="w-12 h-12 text-white" />
              <Cloud className="w-8 h-8 text-white/80 absolute top-2 right-2" />
            </div>
          </div>
          
          <h1 className="text-3xl mb-2" style={{ color: '#006C84' }}>
            Skyla
          </h1>
        </div>
        
        {/* Tagline */}
        <div className="mb-12">
          <p className="text-lg leading-relaxed max-w-80" style={{ color: '#006C84' }}>
            Find your perfect day under the sky
          </p>
        </div>
        
        {/* Get Started Button */}
        <Button 
          onClick={onGetStarted}
          className="w-full max-w-xs py-6 rounded-2xl shadow-lg transition-all duration-300 transform hover:scale-105"
          style={{ 
            background: 'linear-gradient(135deg, #006C84, #005a70)',
            color: '#ffffff',
            '&:hover': { background: 'linear-gradient(135deg, #005a70, #004a5c)' }
          }}
        >
          Get Started
        </Button>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-8 opacity-20">
          <Cloud className="w-16 h-16 text-blue-300" />
        </div>
        <div className="absolute top-32 right-12 opacity-20">
          <Sun className="w-12 h-12 text-yellow-300" />
        </div>
        <div className="absolute bottom-32 left-12 opacity-20">
          <Cloud className="w-20 h-20 text-blue-200" />
        </div>
      </div>
    </div>
  );
}