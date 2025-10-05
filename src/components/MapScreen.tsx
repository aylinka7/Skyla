import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { MapPin, Search, Navigation, Sun, Cloud, CloudRain, Thermometer } from "lucide-react";

interface WeatherLocation {
  id: string;
  name: string;
  coordinates: string;
  temperature: string;
  condition: 'sunny' | 'cloudy' | 'rainy';
  weather: string;
  humidity: string;
  windSpeed: string;
}

export function MapScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<WeatherLocation | null>(null);
  
  const weatherLocations: WeatherLocation[] = [
    {
      id: '1',
      name: 'New York City',
      coordinates: '40.7128°N, 74.0060°W',
      temperature: '22°C',
      condition: 'sunny',
      weather: 'Sunny',
      humidity: '65%',
      windSpeed: '12 km/h'
    },
    {
      id: '2',
      name: 'Los Angeles',
      coordinates: '34.0522°N, 118.2437°W',
      temperature: '25°C',
      condition: 'cloudy',
      weather: 'Partly Cloudy',
      humidity: '70%',
      windSpeed: '8 km/h'
    },
    {
      id: '3',
      name: 'Chicago',
      coordinates: '41.8781°N, 87.6298°W',
      temperature: '18°C',
      condition: 'rainy',
      weather: 'Light Rain',
      humidity: '85%',
      windSpeed: '15 km/h'
    },
    {
      id: '4',
      name: 'Miami',
      coordinates: '25.7617°N, 80.1918°W',
      temperature: '28°C',
      condition: 'sunny',
      weather: 'Clear Sky',
      humidity: '75%',
      windSpeed: '10 km/h'
    },
    {
      id: '5',
      name: 'Seattle',
      coordinates: '47.6062°N, 122.3321°W',
      temperature: '16°C',
      condition: 'cloudy',
      weather: 'Overcast',
      humidity: '80%',
      windSpeed: '6 km/h'
    }
  ];

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'sunny':
        return <Sun className="w-6 h-6 text-yellow-500" />;
      case 'cloudy':
        return <Cloud className="w-6 h-6 text-gray-500" />;
      case 'rainy':
        return <CloudRain className="w-6 h-6 text-blue-500" />;
      default:
        return <Sun className="w-6 h-6 text-yellow-500" />;
    }
  };

  const getTemperatureColor = (temp: number) => {
    if (temp >= 25) return 'text-red-600';
    if (temp >= 15) return 'text-yellow-600';
    return 'text-blue-600';
  };

  const filteredLocations = weatherLocations.filter(location =>
    location.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full bg-gradient-to-b from-blue-50 to-white">
      <div className="px-6 pt-8 pb-24">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <MapPin className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl text-blue-900">Weather Map</h2>
          </div>
          <p className="text-blue-600">Weather conditions around the world</p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
            <Input
              placeholder="Search for a city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-blue-50/50 border-blue-200 focus:border-blue-400 rounded-xl"
            />
          </div>
        </div>

        {/* Mock Map Area */}
        <Card className="bg-white/80 backdrop-blur-sm border-blue-100 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="bg-gradient-to-br from-blue-100 to-green-100 rounded-lg h-48 flex items-center justify-center relative overflow-hidden">
              <div className="text-center">
                <Navigation className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                <p className="text-blue-800">Interactive Weather Map</p>
                <p className="text-sm text-blue-600">Tap locations to see weather details</p>
              </div>
              
              {/* Mock location pins */}
              <div className="absolute top-6 left-8">
                <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
              </div>
              <div className="absolute top-12 right-16">
                <div className="w-3 h-3 bg-gray-500 rounded-full animate-pulse"></div>
              </div>
              <div className="absolute bottom-8 left-16">
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              </div>
              <div className="absolute bottom-12 right-8">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Location List */}
        <div className="space-y-3">
          <h3 className="text-lg text-blue-900 mb-3">Nearby Locations</h3>
          {filteredLocations.map((location) => (
            <Card 
              key={location.id} 
              className={`bg-white/80 backdrop-blur-sm border-blue-100 shadow-lg cursor-pointer transition-all duration-200 ${
                selectedLocation?.id === location.id ? 'ring-2 ring-blue-400 bg-blue-50/50' : 'hover:shadow-xl'
              }`}
              onClick={() => setSelectedLocation(location)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <h4 className="text-blue-900">{location.name}</h4>
                    </div>
                    <p className="text-xs text-blue-600 mb-2">{location.coordinates}</p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        {getWeatherIcon(location.condition)}
                        <span className="text-sm text-gray-700">{location.weather}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${getTemperatureColor(parseInt(location.temperature))}`}>
                      {location.temperature}
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {location.condition}
                    </Badge>
                  </div>
                </div>
                
                {/* Expanded details */}
                {selectedLocation?.id === location.id && (
                  <div className="mt-4 pt-4 border-t border-blue-100">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <span className="text-gray-600">Humidity: {location.humidity}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span className="text-gray-600">Wind: {location.windSpeed}</span>
                      </div>
                    </div>
                    <Button 
                      className="w-full mt-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
                      size="sm"
                    >
                      Plan Activity Here
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Legend */}
        <Card className="bg-white/80 backdrop-blur-sm border-blue-100 shadow-lg mt-6">
          <CardHeader>
            <CardTitle className="text-blue-800 text-sm">Map Legend</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span>Sunny</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                <span>Cloudy</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span>Rainy</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span>Hot</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}