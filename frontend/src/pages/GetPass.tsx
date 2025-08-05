import { useState } from 'react';
import { QrCode, Download, Mail, User, Calendar, MapPin, Clock, Ticket, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Layout from '@/components/Layout';
import { useToast } from '@/hooks/use-toast';
import musicFestival from '@/assets/music-festival-hero.jpg';
import conferenceEvent from '@/assets/conference-event.jpg';
import weddingEvent from '@/assets/wedding-event.jpg';
import networkingEvent from '@/assets/networking-event.jpg';

const GetPass = () => {
  const { toast } = useToast();
  const [selectedEvent, setSelectedEvent] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [userInfo, setUserInfo] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com'
  });
  const [passGenerated, setPassGenerated] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const availableEvents = [
    {
      id: 'music-festival',
      title: "Summer Music Festival 2024",
      image: musicFestival,
      dates: ["July 15, 2024", "July 16, 2024"],
      location: "Central Park, New York",
      price: "Free",
      type: "Music Event"
    },
    {
      id: 'tech-conference',
      title: "Tech Conference 2024",
      image: conferenceEvent,
      dates: ["August 22, 2024", "August 23, 2024"],
      location: "Convention Center, SF",
      price: "$299",
      type: "Conference"
    },
    {
      id: 'networking-mixer',
      title: "Networking Mixer",
      image: networkingEvent,
      dates: ["August 30, 2024"],
      location: "Downtown Hub, NYC",
      price: "$25",
      type: "Networking"
    }
  ];

  const selectedEventData = availableEvents.find(event => event.id === selectedEvent);

  const handleGeneratePass = async () => {
    if (!selectedEvent || !selectedDate || !userInfo.name || !userInfo.email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setPassGenerated(true);
    setIsGenerating(false);
    
    toast({
      title: "Pass Generated!",
      description: "Your event pass has been generated successfully.",
    });
  };

  const handleDownloadPass = () => {
    toast({
      title: "Download Started",
      description: "Your pass is being downloaded as a PDF.",
    });
  };

  const handleEmailPass = () => {
    toast({
      title: "Email Sent",
      description: `Pass has been sent to ${userInfo.email}`,
    });
  };

  if (passGenerated && selectedEventData) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-soft">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Success Header */}
            <div className="text-center mb-8 animate-fade-in">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-success/10 rounded-full mb-4">
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Pass Generated Successfully!
              </h1>
              <p className="text-lg text-muted-foreground">
                Your event pass is ready. Save it to your device or email it to yourself.
              </p>
            </div>

            {/* Pass Preview */}
            <div className="max-w-md mx-auto animate-scale-in">
              <Card className="bg-gradient-card shadow-strong border-0 overflow-hidden">
                <div className="relative">
                  {/* Event Image */}
                  <div className="h-32 bg-gradient-primary relative overflow-hidden">
                    <img 
                      src={selectedEventData.image}
                      alt={selectedEventData.title}
                      className="w-full h-full object-cover opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-primary/80"></div>
                    <div className="absolute top-4 left-4 right-4">
                      <Badge className="bg-white/20 text-white border-white/30">
                        <Ticket className="h-3 w-3 mr-1" />
                        Event Pass
                      </Badge>
                    </div>
                  </div>

                  {/* Pass Content */}
                  <CardContent className="p-6">
                    {/* Event Info */}
                    <div className="text-center mb-6">
                      <h2 className="text-xl font-bold text-foreground mb-1">
                        {selectedEventData.title}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {selectedEventData.type}
                      </p>
                    </div>

                    {/* Event Details */}
                    <div className="space-y-3 mb-6 text-sm">
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span className="text-foreground">{selectedDate}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span className="text-foreground">{selectedEventData.location}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <User className="h-4 w-4 text-primary" />
                        <span className="text-foreground">{userInfo.name}</span>
                      </div>
                    </div>

                    {/* QR Code */}
                    <div className="text-center mb-6">
                      <div className="inline-block p-4 bg-white rounded-lg shadow-soft">
                        <div className="w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                          <QrCode className="h-16 w-16 text-primary" />
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Scan this code at the event entrance
                      </p>
                    </div>

                    {/* Pass ID */}
                    <div className="text-center border-t border-border pt-4">
                      <p className="text-xs text-muted-foreground">Pass ID</p>
                      <p className="text-sm font-mono text-foreground">
                        {selectedEvent.toUpperCase()}-{Math.random().toString(36).substr(2, 8).toUpperCase()}
                      </p>
                    </div>
                  </CardContent>
                </div>
              </Card>

              {/* Action Buttons */}
              <div className="mt-6 space-y-3">
                <Button 
                  onClick={handleDownloadPass}
                  className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Pass (PDF)
                </Button>
                <Button 
                  onClick={handleEmailPass}
                  variant="outline" 
                  className="w-full"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Email to {userInfo.email}
                </Button>
                <Button 
                  onClick={() => setPassGenerated(false)}
                  variant="ghost" 
                  className="w-full"
                >
                  Generate Another Pass
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-gradient-soft border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center animate-fade-in">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Get Your Event Pass
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Select an event and generate your digital pass. It's quick, easy, and secure.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form Section */}
            <div className="space-y-6 animate-slide-up">
              <Card className="shadow-soft border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Ticket className="h-5 w-5 text-primary" />
                    <span>Event Selection</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Event Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="event">Select Event *</Label>
                    <Select value={selectedEvent} onValueChange={setSelectedEvent}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose an event" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableEvents.map((event) => (
                          <SelectItem key={event.id} value={event.id}>
                            {event.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Date Selection */}
                  {selectedEventData && (
                    <div className="space-y-2">
                      <Label htmlFor="date">Select Date *</Label>
                      <Select value={selectedDate} onValueChange={setSelectedDate}>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose a date" />
                        </SelectTrigger>
                        <SelectContent>
                          {selectedEventData.dates.map((date) => (
                            <SelectItem key={date} value={date}>
                              {date}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="shadow-soft border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="h-5 w-5 text-primary" />
                    <span>Your Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={userInfo.name}
                      onChange={(e) => setUserInfo({...userInfo, name: e.target.value})}
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={userInfo.email}
                      onChange={(e) => setUserInfo({...userInfo, email: e.target.value})}
                      placeholder="Enter your email"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Generate Button */}
              <Button 
                onClick={handleGeneratePass}
                disabled={isGenerating || !selectedEvent || !selectedDate}
                className="w-full bg-gradient-primary hover:opacity-90 transition-opacity h-12"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                    Generating Pass...
                  </>
                ) : (
                  <>
                    <QrCode className="h-4 w-4 mr-2" />
                    Generate Pass
                  </>
                )}
              </Button>
            </div>

            {/* Preview Section */}
            <div className="space-y-6 animate-scale-in">
              {selectedEventData ? (
                <Card className="shadow-soft border-0">
                  <CardHeader>
                    <CardTitle>Event Preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Event Image */}
                      <div className="relative rounded-lg overflow-hidden">
                        <img 
                          src={selectedEventData.image}
                          alt={selectedEventData.title}
                          className="w-full h-32 object-cover"
                        />
                        <div className="absolute top-2 right-2">
                          <Badge>{selectedEventData.type}</Badge>
                        </div>
                      </div>

                      {/* Event Details */}
                      <div>
                        <h3 className="font-semibold text-lg mb-2">{selectedEventData.title}</h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4" />
                            <span>{selectedEventData.location}</span>
                          </div>
                          {selectedDate && (
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-4 w-4" />
                              <span>{selectedDate}</span>
                            </div>
                          )}
                          <div className="flex items-center space-x-2">
                            <Ticket className="h-4 w-4" />
                            <span>Price: {selectedEventData.price}</span>
                          </div>
                        </div>
                      </div>

                      <Separator />

                      {/* Pass Preview */}
                      <div>
                        <h4 className="font-medium mb-2">Pass will include:</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• QR code for easy entry</li>
                          <li>• Event details and location</li>
                          <li>• Your personal information</li>
                          <li>• Digital signature for security</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="shadow-soft border-0">
                  <CardContent className="p-8 text-center">
                    <Ticket className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">Select an Event</h3>
                    <p className="text-muted-foreground">
                      Choose an event from the dropdown to see the preview and generate your pass.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default GetPass;