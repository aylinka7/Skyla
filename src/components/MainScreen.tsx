import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { MapPin, Calendar, Target } from "lucide-react";

interface MainScreenProps {
  onCheckWeather: (data: FormData) => void;
}

export interface FormData {
  location: string;
  date: string;
  activity: string;
}

export function MainScreen({ onCheckWeather }: MainScreenProps) {
  const [formData, setFormData] = useState<FormData>({
    location: "",
    date: "",
    activity: ""
  });

  const handleSubmit = () => {
    if (formData.location && formData.date && formData.activity) {
      onCheckWeather(formData);
    }
  };

  const isFormValid = formData.location && formData.date && formData.activity;

  return (
    <div className="h-full bg-gradient-to-b from-blue-50 to-white">
      <div className="px-6 pt-8 pb-24">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl mb-2 text-blue-900">Plan Your Perfect Day</h2>
          <p className="text-blue-600">Tell us what you're planning</p>
        </div>

        {/* Form Card */}
        <Card className="bg-white/80 backdrop-blur-sm border-blue-100 shadow-xl">
          <CardHeader>
            <CardTitle className="text-blue-800">Activity Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Location */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-blue-700">
                <MapPin className="w-4 h-4" />
                Location
              </Label>
              <div className="relative">
                <Input
                  placeholder="Enter city or location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="pl-4 pr-12 bg-blue-50/50 border-blue-200 focus:border-blue-400 rounded-xl"
                />
                <button className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <MapPin className="w-5 h-5 text-blue-400" />
                </button>
              </div>
            </div>

            {/* Date */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-blue-700">
                <Calendar className="w-4 h-4" />
                Date
              </Label>
              <Input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="bg-blue-50/50 border-blue-200 focus:border-blue-400 rounded-xl"
              />
            </div>

            {/* Activity */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-blue-700">
                <Target className="w-4 h-4" />
                Activity
              </Label>
              <Select onValueChange={(value) => setFormData({ ...formData, activity: value })}>
                <SelectTrigger className="bg-blue-50/50 border-blue-200 focus:border-blue-400 rounded-xl">
                  <SelectValue placeholder="Choose your activity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vacation">Vacation</SelectItem>
                  <SelectItem value="hiking">Hiking</SelectItem>
                  <SelectItem value="fishing">Fishing</SelectItem>
                  <SelectItem value="picnic">Picnic</SelectItem>
                  <SelectItem value="wedding">Wedding</SelectItem>
                  <SelectItem value="sports">Sports</SelectItem>
                  <SelectItem value="photography">Photography</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Check Weather Button */}
        <div className="mt-8">
          <Button 
            onClick={handleSubmit}
            disabled={!isFormValid}
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-300 disabled:to-gray-400 text-white py-6 rounded-2xl shadow-lg transition-all duration-300"
          >
            Check Weather Conditions
          </Button>
        </div>

        {/* Tips */}
        <div className="mt-6 p-4 bg-blue-50/50 rounded-xl border border-blue-100">
          <p className="text-sm text-blue-600 text-center">
            💡 I'll analyze weather patterns to find the best conditions for your activity
          </p>
        </div>
      </div>
    </div>
  );
}