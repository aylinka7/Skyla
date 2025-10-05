import { useState } from "react";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { MainScreen, FormData } from "./components/MainScreen";
import { ResultsScreen } from "./components/ResultsScreen";
import { CalendarScreen } from "./components/CalendarScreen";
import { SavedScreen } from "./components/SavedScreen";
import { MapScreen } from "./components/MapScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { BottomNavigation } from "./components/BottomNavigation";

type Screen = "welcome" | "main" | "results" | "calendar" | "saved" | "map" | "profile";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("welcome");
  const [formData, setFormData] = useState<FormData | null>(null);
  const [activeTab, setActiveTab] = useState("home");

  const handleGetStarted = () => {
    setCurrentScreen("main");
  };

  const handleCheckWeather = (data: FormData) => {
    setFormData(data);
    setCurrentScreen("results");
  };

  const handleBackToForm = () => {
    setCurrentScreen("main");
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === "home") {
      setCurrentScreen("main");
    } else if (tab === "calendar") {
      setCurrentScreen("calendar");
    } else if (tab === "saved") {
      setCurrentScreen("saved");
    } else if (tab === "map") {
      setCurrentScreen("map");
    } else if (tab === "profile") {
      setCurrentScreen("profile");
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "welcome":
        return <WelcomeScreen onGetStarted={handleGetStarted} />;
      case "main":
        return <MainScreen onCheckWeather={handleCheckWeather} />;
      case "results":
        return formData ? (
          <ResultsScreen formData={formData} onBackToForm={handleBackToForm} />
        ) : null;
      case "calendar":
        return <CalendarScreen />;
      case "saved":
        return <SavedScreen />;
      case "map":
        return <MapScreen />;
      case "profile":
        return <ProfileScreen />;
      default:
        return <WelcomeScreen onGetStarted={handleGetStarted} />;
    }
  };



  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Mobile App Container */}
      <div className="max-w-sm mx-auto bg-white shadow-2xl min-h-screen relative">
        {/* Screen Content */}
        <div className="h-screen overflow-auto">
          {renderScreen()}
        </div>
        
        {/* Bottom Navigation - Only show after welcome screen */}
        {currentScreen !== "welcome" && (
          <BottomNavigation 
            activeTab={activeTab} 
            onTabChange={handleTabChange}
          />
        )}
      </div>
    </div>
  );
}