import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Sun, Cloud, Droplets, Wind, Thermometer, Calendar, MapPin, Smile, Meh, Frown } from "lucide-react";
import type { FormData } from "./MainScreen";

interface ResultsScreenProps {
  formData: FormData;
  onBackToForm: () => void;
}

export function ResultsScreen({ formData, onBackToForm }: ResultsScreenProps) {
  // Mock weather data - in a real app this would come from an API
  const weatherData = {
    temperature: 24,
    humidity: 65,
    wind: 12,
    precipitation: 5,
    condition: "sunny",
    comfortLevel: 85
  };

  const getComfortIcon = (level: number) => {
    if (level >= 80) return <Smile className="w-8 h-8 text-green-500" />;
    if (level >= 60) return <Meh className="w-8 h-8 text-yellow-500" />;
    return <Frown className="w-8 h-8 text-red-500" />;
  };

  const getComfortColor = (level: number) => {
    if (level >= 80) return "bg-green-500";
    if (level >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const capitalizeFirst = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <div className="h-full bg-gradient-to-b from-blue-50 to-white">
      <div className="px-6 pt-8 pb-24">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl mb-2 text-blue-900">Weather Forecast</h2>
          <div className="flex items-center justify-center gap-2 text-blue-600">
            <MapPin className="w-4 h-4" />
            <span>{formData.location}</span>
            <Calendar className="w-4 h-4 ml-2" />
            <span>{formatDate(formData.date)}</span>
          </div>
        </div>

        {/* Main Result Message */}
        <Card className="mb-6 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="mb-4">
                <Sun className="w-16 h-16 text-yellow-400 mx-auto" />
              </div>
              <p className="text-lg text-green-800 leading-relaxed">
                On {formatDate(formData.date)} in {formData.location}, it will be very sunny and warm — perfect for {formData.activity}!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Weather Summary Card */}
        <Card className="mb-6 bg-white/80 backdrop-blur-sm border-blue-100 shadow-lg">
          <CardHeader>
            <CardTitle className="text-blue-800">Weather Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Thermometer className="w-6 h-6 text-red-400" />
                <div>
                  <p className="text-sm text-blue-600">Temperature</p>
                  <p className="text-lg">{weatherData.temperature}°C</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Droplets className="w-6 h-6 text-blue-400" />
                <div>
                  <p className="text-sm text-blue-600">Humidity</p>
                  <p className="text-lg">{weatherData.humidity}%</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Wind className="w-6 h-6 text-gray-400" />
                <div>
                  <p className="text-sm text-blue-600">Wind</p>
                  <p className="text-lg">{weatherData.wind} km/h</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Cloud className="w-6 h-6 text-gray-400" />
                <div>
                  <p className="text-sm text-blue-600">Rain Chance</p>
                  <p className="text-lg">{weatherData.precipitation}%</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Comfort Level */}
        <Card className="mb-6 bg-white/80 backdrop-blur-sm border-blue-100 shadow-lg">
          <CardHeader>
            <CardTitle className="text-blue-800 flex items-center gap-2">
              {getComfortIcon(weatherData.comfortLevel)}
              Comfort Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-blue-600">Perfect for {formData.activity}</span>
                <span className="text-lg">{weatherData.comfortLevel}%</span>
              </div>
              <Progress 
                value={weatherData.comfortLevel} 
                className="h-3"
                style={{
                  background: `linear-gradient(to right, ${getComfortColor(weatherData.comfortLevel)} ${weatherData.comfortLevel}%, #e5e7eb ${weatherData.comfortLevel}%)`
                }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Suggestion */}
        <Card className="mb-6 bg-blue-50/50 border-blue-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <h3 className="text-lg mb-2 text-blue-800">💡 Pro Tip</h3>
              <p className="text-blue-700">
                A better date might be July 14 – conditions will be even more comfortable for {formData.activity}.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Calendar Sync */}
        <Card className="mb-6 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <Calendar className="w-12 h-12 text-purple-500 mx-auto mb-3" />
              <h3 className="text-lg mb-2 text-purple-800">Calendar Sync</h3>
              <p className="text-purple-700 mb-4">
                Add this event to your calendar with weather reminder
              </p>
              <Button 
                className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-xl"
              >
                Add to Calendar
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button 
            onClick={onBackToForm}
            variant="outline"
            className="w-full border-blue-200 text-blue-700 hover:bg-blue-50 py-6 rounded-2xl"
          >
            Check Another Date
          </Button>
          
          <Button 
            className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-6 rounded-2xl"
          >
            Save This Forecast
          </Button>
        </div>
      </div>
    </div>
  );
}