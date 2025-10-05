import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Heart, MapPin, Calendar, Sun, Cloud, CloudRain, Trash2 } from "lucide-react";

interface SavedForecast {
  id: string;
  location: string;
  date: string;
  activity: string;
  weather: string;
  temperature: string;
  condition: 'sunny' | 'cloudy' | 'rainy';
  recommendation: string;
}

export function SavedScreen() {
  const [savedForecasts, setSavedForecasts] = useState<SavedForecast[]>([
    {
      id: '1',
      location: 'New York, NY',
      date: '2024-10-15',
      activity: 'hiking',
      weather: 'Sunny',
      temperature: '22°C',
      condition: 'sunny',
      recommendation: 'Perfect conditions for hiking!'
    },
    {
      id: '2',
      location: 'San Francisco, CA',
      date: '2024-10-20',
      activity: 'photography',
      weather: 'Partly Cloudy',
      temperature: '18°C',
      condition: 'cloudy',
      recommendation: 'Great lighting for photography'
    },
    {
      id: '3',
      location: 'Miami, FL',
      date: '2024-10-25',
      activity: 'picnic',
      weather: 'Light Rain',
      temperature: '25°C',
      condition: 'rainy',
      recommendation: 'Consider indoor alternatives'
    }
  ]);

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'sunny':
        return <Sun className="w-8 h-8 text-yellow-500" />;
      case 'cloudy':
        return <Cloud className="w-8 h-8 text-gray-500" />;
      case 'rainy':
        return <CloudRain className="w-8 h-8 text-blue-500" />;
      default:
        return <Sun className="w-8 h-8 text-yellow-500" />;
    }
  };

  const getRecommendationColor = (condition: string) => {
    switch (condition) {
      case 'sunny':
        return 'bg-green-100 text-green-700';
      case 'cloudy':
        return 'bg-yellow-100 text-yellow-700';
      case 'rainy':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const deleteForecast = (id: string) => {
    setSavedForecasts(prev => prev.filter(forecast => forecast.id !== id));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="h-full bg-gradient-to-b from-blue-50 to-white">
      <div className="px-6 pt-8 pb-24">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Heart className="w-6 h-6 text-red-500" />
            <h2 className="text-2xl text-blue-900">Saved Forecasts</h2>
          </div>
          <p className="text-blue-600">Your favorite weather predictions</p>
        </div>

        {/* Saved Forecasts List */}
        <div className="space-y-4">
          {savedForecasts.length === 0 ? (
            <Card className="bg-white/80 backdrop-blur-sm border-blue-100 shadow-lg">
              <CardContent className="p-8 text-center">
                <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg mb-2 text-gray-600">No Saved Forecasts</h3>
                <p className="text-gray-500">Save weather forecasts from the results page to see them here</p>
              </CardContent>
            </Card>
          ) : (
            savedForecasts.map((forecast) => (
              <Card key={forecast.id} className="bg-white/80 backdrop-blur-sm border-blue-100 shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-blue-800 flex items-center gap-2 mb-1">
                        <MapPin className="w-4 h-4" />
                        {forecast.location}
                      </CardTitle>
                      <div className="flex items-center gap-4 text-sm text-blue-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {formatDate(forecast.date)}
                        </div>
                        <Badge variant="outline" className="capitalize">
                          {forecast.activity}
                        </Badge>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteForecast(forecast.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {getWeatherIcon(forecast.condition)}
                      <div>
                        <div className="font-medium text-gray-800">{forecast.weather}</div>
                        <div className="text-2xl font-bold text-blue-900">{forecast.temperature}</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className={`p-3 rounded-lg ${getRecommendationColor(forecast.condition)}`}>
                    <p className="text-sm">{forecast.recommendation}</p>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Clear All Button */}
        {savedForecasts.length > 0 && (
          <div className="mt-8">
            <Button 
              variant="outline"
              onClick={() => setSavedForecasts([])}
              className="w-full border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
            >
              Clear All Saved Forecasts
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}