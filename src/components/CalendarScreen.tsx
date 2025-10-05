import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight, Sun, Cloud, CloudRain, Snow, Wind, MapPin, Calendar } from "lucide-react";

export function CalendarScreen() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedLocation, setSelectedLocation] = useState("New York");

  // Mock weather data for the month
  const getWeatherForDate = (date: number) => {
    const weatherTypes = [
      { icon: Sun, temp: "24°", condition: "sunny", color: "text-yellow-500", bg: "bg-yellow-50" },
      { icon: Cloud, temp: "18°", condition: "cloudy", color: "text-gray-500", bg: "bg-gray-50" },
      { icon: CloudRain, temp: "15°", condition: "rainy", color: "text-blue-500", bg: "bg-blue-50" },
      { icon: Wind, temp: "20°", condition: "windy", color: "text-gray-600", bg: "bg-gray-100" }
    ];
    
    return weatherTypes[date % weatherTypes.length];
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + (direction === 'next' ? 1 : -1));
      return newDate;
    });
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-20"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const weather = getWeatherForDate(day);
      const WeatherIcon = weather.icon;
      const isToday = day === new Date().getDate() && 
                     currentDate.getMonth() === new Date().getMonth() &&
                     currentDate.getFullYear() === new Date().getFullYear();

      days.push(
        <div
          key={day}
          className={`h-20 p-1 border border-blue-100 rounded-lg ${weather.bg} ${
            isToday ? 'ring-2 ring-blue-500' : ''
          } hover:shadow-md transition-all duration-200 cursor-pointer`}
        >
          <div className="flex flex-col h-full">
            <div className={`text-sm mb-1 ${isToday ? 'font-semibold text-blue-600' : 'text-gray-600'}`}>
              {day}
            </div>
            <div className="flex-1 flex flex-col items-center justify-center">
              <WeatherIcon className={`w-4 h-4 ${weather.color} mb-1`} />
              <span className="text-xs text-gray-700">{weather.temp}</span>
            </div>
          </div>
        </div>
      );
    }

    return days;
  };

  return (
    <div className="h-full bg-gradient-to-b from-blue-50 to-white">
      <div className="px-6 pt-8 pb-24">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl mb-2 text-blue-900">Weather Calendar</h2>
          <div className="flex items-center justify-center gap-2 text-blue-600">
            <MapPin className="w-4 h-4" />
            <span>{selectedLocation}</span>
          </div>
        </div>

        {/* Month Navigation */}
        <Card className="mb-6 bg-white/80 backdrop-blur-sm border-blue-100 shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
              <button
                onClick={() => navigateMonth('prev')}
                className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <CardTitle className="text-blue-800">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </CardTitle>
              
              <button
                onClick={() => navigateMonth('next')}
                className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </CardHeader>
        </Card>

        {/* Calendar Grid */}
        <Card className="mb-6 bg-white/80 backdrop-blur-sm border-blue-100 shadow-lg">
          <CardContent className="p-4">
            {/* Week days header */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {weekDays.map((day) => (
                <div key={day} className="text-center text-sm text-blue-600 py-2">
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar days */}
            <div className="grid grid-cols-7 gap-1">
              {renderCalendarDays()}
            </div>
          </CardContent>
        </Card>

        {/* Weather Legend */}
        <Card className="bg-white/80 backdrop-blur-sm border-blue-100 shadow-lg">
          <CardHeader>
            <CardTitle className="text-blue-800">Weather Legend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <Sun className="w-5 h-5 text-yellow-500" />
                <span className="text-sm text-gray-700">Sunny</span>
              </div>
              <div className="flex items-center gap-2">
                <Cloud className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-700">Cloudy</span>
              </div>
              <div className="flex items-center gap-2">
                <CloudRain className="w-5 h-5 text-blue-500" />
                <span className="text-sm text-gray-700">Rainy</span>
              </div>
              <div className="flex items-center gap-2">
                <Wind className="w-5 h-5 text-gray-600" />
                <span className="text-sm text-gray-700">Windy</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Google Calendar Sync */}
        <Card className="bg-white/80 backdrop-blur-sm border-blue-100 shadow-lg mt-6">
          <CardContent className="p-6">
            <div className="text-center">
              <Calendar className="w-12 h-12 text-blue-600 mx-auto mb-3" />
              <h3 className="text-lg text-blue-900 mb-2">Sync with Google Calendar</h3>
              <p className="text-sm text-blue-600 mb-4">
                Automatically add your weather-planned activities to Google Calendar
              </p>
              <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white">
                Connect Google Calendar
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="bg-green-50 p-4 rounded-xl border border-green-200">
            <div className="text-center">
              <Sun className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <p className="text-sm text-green-600">Perfect Days</p>
              <p className="text-xl text-green-800">12</p>
            </div>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
            <div className="text-center">
              <CloudRain className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <p className="text-sm text-blue-600">Rainy Days</p>
              <p className="text-xl text-blue-800">8</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}