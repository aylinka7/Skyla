import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { 
  User, 
  Camera, 
  MapPin, 
  Bell, 
  Globe, 
  Thermometer, 
  Settings, 
  Heart,
  Calendar,
  Shield,
  HelpCircle,
  LogOut
} from "lucide-react";

interface UserProfile {
  name: string;
  email: string;
  location: string;
  avatar?: string;
  preferences: {
    temperatureUnit: 'celsius' | 'fahrenheit';
    notifications: boolean;
    autoSync: boolean;
    language: string;
  };
  stats: {
    savedForecasts: number;
    activitiesPlanned: number;
    accuratePredictions: number;
  };
}

export function ProfileScreen() {
  const [profile, setProfile] = useState<UserProfile>({
    name: "Alex Johnson",
    email: "alex.johnson@email.com",
    location: "New York, NY",
    preferences: {
      temperatureUnit: 'celsius',
      notifications: true,
      autoSync: false,
      language: 'English'
    },
    stats: {
      savedForecasts: 12,
      activitiesPlanned: 28,
      accuratePredictions: 85
    }
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(profile);

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  const handleAvatarChange = () => {
    // Mock avatar upload - in real app, this would handle file upload
    const newAvatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${Math.random()}`;
    setEditedProfile({ ...editedProfile, avatar: newAvatar });
  };

  return (
    <div className="h-full bg-gradient-to-b from-blue-50 to-white">
      <div className="px-6 pt-8 pb-24">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <User className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl text-blue-900">Profile</h2>
          </div>
          <p className="text-blue-600">Manage your account and preferences</p>
        </div>

        {/* Profile Picture and Basic Info */}
        <Card className="bg-white/80 backdrop-blur-sm border-blue-100 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={editedProfile.avatar} />
                  <AvatarFallback className="bg-blue-100 text-blue-600 text-xl">
                    {editedProfile.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                {isEditing && (
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-white border-2 border-blue-200"
                    onClick={handleAvatarChange}
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                )}
              </div>
              <div className="flex-1">
                {isEditing ? (
                  <div className="space-y-2">
                    <Input
                      value={editedProfile.name}
                      onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                      className="bg-blue-50/50 border-blue-200"
                    />
                    <Input
                      value={editedProfile.email}
                      onChange={(e) => setEditedProfile({ ...editedProfile, email: e.target.value })}
                      className="bg-blue-50/50 border-blue-200"
                    />
                  </div>
                ) : (
                  <>
                    <h3 className="text-xl text-blue-900">{profile.name}</h3>
                    <p className="text-blue-600">{profile.email}</p>
                    <div className="flex items-center gap-1 text-sm text-blue-500 mt-1">
                      <MapPin className="w-4 h-4" />
                      {profile.location}
                    </div>
                  </>
                )}
              </div>
            </div>
            
            <div className="flex gap-2">
              {isEditing ? (
                <>
                  <Button onClick={handleSave} className="flex-1 bg-blue-600 hover:bg-blue-700">
                    Save Changes
                  </Button>
                  <Button onClick={handleCancel} variant="outline" className="flex-1">
                    Cancel
                  </Button>
                </>
              ) : (
                <Button onClick={() => setIsEditing(true)} variant="outline" className="w-full">
                  Edit Profile
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <Card className="bg-white/80 backdrop-blur-sm border-blue-100 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="text-blue-800">Your Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{profile.stats.savedForecasts}</div>
                <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
                  <Heart className="w-3 h-3" />
                  Saved
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{profile.stats.activitiesPlanned}</div>
                <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
                  <Calendar className="w-3 h-3" />
                  Planned
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">{profile.stats.accuratePredictions}%</div>
                <div className="text-sm text-gray-600">Accuracy</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card className="bg-white/80 backdrop-blur-sm border-blue-100 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="text-blue-800 flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Temperature Unit */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-blue-600" />
                <Label>Temperature Unit</Label>
              </div>
              <div className="flex gap-2">
                <Badge 
                  variant={editedProfile.preferences.temperatureUnit === 'celsius' ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => setEditedProfile({
                    ...editedProfile,
                    preferences: { ...editedProfile.preferences, temperatureUnit: 'celsius' }
                  })}
                >
                  °C
                </Badge>
                <Badge 
                  variant={editedProfile.preferences.temperatureUnit === 'fahrenheit' ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => setEditedProfile({
                    ...editedProfile,
                    preferences: { ...editedProfile.preferences, temperatureUnit: 'fahrenheit' }
                  })}
                >
                  °F
                </Badge>
              </div>
            </div>

            {/* Notifications */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-blue-600" />
                <Label>Push Notifications</Label>
              </div>
              <Switch
                checked={editedProfile.preferences.notifications}
                onCheckedChange={(checked) => setEditedProfile({
                  ...editedProfile,
                  preferences: { ...editedProfile.preferences, notifications: checked }
                })}
              />
            </div>

            {/* Auto Sync */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-600" />
                <Label>Auto Calendar Sync</Label>
              </div>
              <Switch
                checked={editedProfile.preferences.autoSync}
                onCheckedChange={(checked) => setEditedProfile({
                  ...editedProfile,
                  preferences: { ...editedProfile.preferences, autoSync: checked }
                })}
              />
            </div>

            {/* Language */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-600" />
                <Label>Language</Label>
              </div>
              <Badge variant="outline">{editedProfile.preferences.language}</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Account Actions */}
        <div className="space-y-3">
          <Button variant="outline" className="w-full justify-start gap-2 bg-white/80">
            <Shield className="w-4 h-4" />
            Privacy & Security
          </Button>
          
          <Button variant="outline" className="w-full justify-start gap-2 bg-white/80">
            <HelpCircle className="w-4 h-4" />
            Help & Support
          </Button>
          
          <Button variant="outline" className="w-full justify-start gap-2 bg-white/80 text-red-600 border-red-200 hover:bg-red-50">
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>

        {/* App Version */}
        <div className="text-center mt-8 text-sm text-gray-500">
          Skyla v1.0.0
        </div>
      </div>
    </div>
  );
}