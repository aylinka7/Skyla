import { Home, Heart, Map, User, Calendar } from "lucide-react";

interface BottomNavigationProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export function BottomNavigation({ activeTab = "home", onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: "home", icon: Home, label: "Home" },
    { id: "saved", icon: Heart, label: "Saved" },
    { id: "calendar", icon: Calendar, label: "Calendar" },
    { id: "map", icon: Map, label: "Map" },
    { id: "profile", icon: User, label: "Profile" }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-blue-100">
      <div className="flex items-center justify-around py-2 px-2 safe-area-pb">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange?.(tab.id)}
              className={`flex flex-col items-center justify-center py-2 px-2 rounded-lg transition-all duration-200 ${
                isActive 
                  ? "bg-blue-100 text-blue-600" 
                  : "text-gray-500 hover:text-blue-500 hover:bg-blue-50"
              }`}
            >
              <Icon className={`w-6 h-6 mb-1 ${isActive ? "stroke-2" : "stroke-1.5"}`} />
              <span className="text-xs">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}