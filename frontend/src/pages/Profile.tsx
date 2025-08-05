import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Ticket,
  Edit3,
  Camera,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Layout from "@/components/Layout";
import { useToast } from "@/hooks/use-toast";
import musicFestival from "@/assets/music-festival-hero.jpg";
import conferenceEvent from "@/assets/conference-event.jpg";
import networkingEvent from "@/assets/networking-event.jpg";

const Profile = () => {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "User1",
    email: "user1@gmail.com",
    phone: "+91 99999 99999",
    location: "Pune Maharashtra",
    bio: "Your Bio",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  });

  const myPasses = [
    {
      id: "MUSIC-ABC123",
      eventTitle: "Summer Music Festival 2024",
      eventDate: "July 15, 2024",
      eventTime: "6:00 PM",
      location: "Central Park, New York",
      image: musicFestival,
      status: "active",
      qrCode: true,
    },
    {
      id: "TECH-DEF456",
      eventTitle: "Tech Conference 2024",
      eventDate: "August 22, 2024",
      eventTime: "9:00 AM",
      location: "Convention Center, SF",
      image: conferenceEvent,
      status: "upcoming",
      qrCode: true,
    },
    {
      id: "NET-GHI789",
      eventTitle: "Networking Mixer",
      eventDate: "May 20, 2024",
      eventTime: "7:00 PM",
      location: "Downtown Hub, NYC",
      image: networkingEvent,
      status: "expired",
      qrCode: false,
    },
  ];

  const eventHistory = [
    {
      id: 1,
      title: "Spring Music Concert",
      date: "April 15, 2024",
      location: "Music Hall, Boston",
      attended: true,
      rating: 5,
    },
    {
      id: 2,
      title: "Art Gallery Opening",
      date: "March 10, 2024",
      location: "Modern Art Museum, NYC",
      attended: true,
      rating: 4,
    },
    {
      id: 3,
      title: "Food Festival",
      date: "February 20, 2024",
      location: "Central Square, Cambridge",
      attended: false,
      rating: null,
    },
  ];

  const handleSaveProfile = () => {
    setIsEditing(false);
    toast({
      title: "Profile Updated",
      description: "Your profile has been successfully updated.",
    });
  };

  const handleDownloadPass = (passId: string) => {
    toast({
      title: "Download Started",
      description: `Pass ${passId} is being downloaded.`,
    });
  };

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-gradient-soft border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6 animate-fade-in">
              {/* Avatar */}
              <div className="relative">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-32 h-32 rounded-full object-cover shadow-medium"
                />
                <Button
                  size="sm"
                  variant="secondary"
                  className="absolute bottom-2 right-2 rounded-full w-8 h-8 p-0"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>

              {/* Profile Info */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  {profile.name}
                </h1>
                <p className="text-muted-foreground mb-3">{profile.bio}</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Mail className="h-4 w-4" />
                    <span>{profile.email}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{profile.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Member since 2023</span>
                  </div>
                </div>
              </div>

              {/* Edit Button */}
              <Button
                onClick={() => setIsEditing(!isEditing)}
                variant={isEditing ? "default" : "outline"}
                className="flex items-center space-x-2"
              >
                <Edit3 className="h-4 w-4" />
                <span>{isEditing ? "Cancel" : "Edit Profile"}</span>
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs defaultValue="passes" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 lg:w-96">
              <TabsTrigger value="passes">My Passes</TabsTrigger>
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>

            {/* My Passes Tab */}
            <TabsContent value="passes" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myPasses.map((pass, index) => (
                  <Card
                    key={pass.id}
                    className="overflow-hidden shadow-soft border-0 animate-scale-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="relative">
                      <img
                        src={pass.image}
                        alt={pass.eventTitle}
                        className="w-full h-32 object-cover"
                      />
                      <div className="absolute top-2 right-2">
                        <Badge
                          variant={
                            pass.status === "active"
                              ? "default"
                              : pass.status === "upcoming"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {pass.status}
                        </Badge>
                      </div>
                    </div>

                    <CardContent className="p-4">
                      <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                        {pass.eventTitle}
                      </h3>

                      <div className="space-y-1 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-3 w-3" />
                          <span>{pass.eventDate}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-3 w-3" />
                          <span className="line-clamp-1">{pass.location}</span>
                        </div>
                      </div>

                      <div className="text-xs text-muted-foreground mb-3">
                        Pass ID: {pass.id}
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => handleDownloadPass(pass.id)}
                          disabled={pass.status === "expired"}
                        >
                          <Download className="h-3 w-3 mr-1" />
                          Download
                        </Button>
                        {pass.qrCode && (
                          <Button variant="outline" size="sm" className="px-3">
                            <Ticket className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {myPasses.length === 0 && (
                <div className="text-center py-12 animate-fade-in">
                  <Ticket className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    No passes yet
                  </h3>
                  <p className="text-muted-foreground">
                    Get your first event pass to see it here.
                  </p>
                </div>
              )}
            </TabsContent>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <Card className="shadow-soft border-0 animate-slide-up">
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {isEditing ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={profile.name}
                            onChange={(e) =>
                              setProfile({ ...profile, name: e.target.value })
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={profile.email}
                            onChange={(e) =>
                              setProfile({ ...profile, email: e.target.value })
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            value={profile.phone}
                            onChange={(e) =>
                              setProfile({ ...profile, phone: e.target.value })
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="location">Location</Label>
                          <Input
                            id="location"
                            value={profile.location}
                            onChange={(e) =>
                              setProfile({
                                ...profile,
                                location: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="bio">Bio</Label>
                        <Input
                          id="bio"
                          value={profile.bio}
                          onChange={(e) =>
                            setProfile({ ...profile, bio: e.target.value })
                          }
                        />
                      </div>
                      <div className="flex gap-3">
                        <Button
                          onClick={handleSaveProfile}
                          className="bg-gradient-primary"
                        >
                          Save Changes
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setIsEditing(false)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-muted-foreground">
                            Full Name
                          </Label>
                          <p className="font-medium">{profile.name}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">Email</Label>
                          <p className="font-medium">{profile.email}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">Phone</Label>
                          <p className="font-medium">{profile.phone}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">
                            Location
                          </Label>
                          <p className="font-medium">{profile.location}</p>
                        </div>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Bio</Label>
                        <p className="font-medium">{profile.bio}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* History Tab */}
            <TabsContent value="history" className="space-y-6">
              <Card className="shadow-soft border-0 animate-slide-up">
                <CardHeader>
                  <CardTitle>Event History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {eventHistory.map((event, index) => (
                      <div
                        key={event.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex-1">
                          <h4 className="font-medium">{event.title}</h4>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                            <span>{event.date}</span>
                            <span>{event.location}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          {event.attended ? (
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-3 h-3 rounded-full ${
                                    i < (event.rating || 0)
                                      ? "bg-yellow-400"
                                      : "bg-muted"
                                  }`}
                                />
                              ))}
                            </div>
                          ) : (
                            <Badge variant="outline">Not Attended</Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
