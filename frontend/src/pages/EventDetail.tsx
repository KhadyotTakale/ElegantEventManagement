import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, MapPin, Clock, Users, Star, Share2, Heart, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Layout from '@/components/Layout';
import { useToast } from '@/hooks/use-toast';
import musicFestival from '@/assets/music-festival-hero.jpg';

const EventDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [isLiked, setIsLiked] = useState(false);

  // Mock event data - in real app this would come from API
  const event = {
    id: 1,
    title: "Summer Music Festival 2024",
    date: "July 15, 2024",
    time: "6:00 PM - 11:00 PM",
    location: "Central Park, New York",
    venue: "Great Lawn Stage",
    image: musicFestival,
    description: `Join us for an unforgettable evening of live music featuring top artists from around the world. Experience the magic of summer with food trucks, art installations, and incredible performances under the stars.

This year's lineup includes Grammy-winning artists, emerging indie bands, and local favorites. With multiple stages, interactive art installations, and a variety of food and beverage options, there's something for everyone.

The festival supports local artists and sustainable practices. All proceeds benefit music education programs in local schools. Come be part of something special!`,
    fullDescription: `The Summer Music Festival has been a cornerstone of New York's cultural calendar for over a decade. What started as a small community gathering has grown into one of the city's most anticipated annual events, attracting music lovers from around the world.

Set against the iconic backdrop of Central Park, the festival transforms the Great Lawn into a magical wonderland of sound, light, and community. Our commitment to sustainability means all vendors use compostable materials, and we offset 100% of the event's carbon footprint.

This year features three stages: the Main Stage showcasing headlining acts, the Discovery Stage highlighting emerging artists, and the Acoustic Garden for intimate performances. Between sets, explore our Art Walk featuring installations from local artists, or visit our Maker's Market supporting small businesses.`,
    organizer: {
      name: "Music Events Inc.",
      bio: "Organizing world-class music experiences since 2010",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    attendees: 2500,
    rating: 4.8,
    reviews: 328,
    price: "Free",
    category: "Music",
    tags: ["Music", "Outdoor", "Family-Friendly", "Food & Drinks"],
    highlights: [
      "Live performances from 20+ artists",
      "Food trucks and local vendors",
      "Art installations and maker's market",
      "Family-friendly activities",
      "Free admission and parking"
    ],
    faqs: [
      {
        question: "What should I bring to the festival?",
        answer: "Bring a blanket or lawn chair for seating, sunscreen, and reusable water bottle. Outside food and beverages are not permitted, but there are plenty of vendors on-site."
      },
      {
        question: "Is the event rain or shine?",
        answer: "Yes, the festival will continue rain or shine. In case of severe weather, we may temporarily pause performances for safety. Check our website for real-time updates."
      },
      {
        question: "Are pets allowed?",
        answer: "Service animals are welcome. For the safety and comfort of all attendees, personal pets are not permitted at the festival."
      },
      {
        question: "What time should I arrive?",
        answer: "Gates open at 5:00 PM, with the first performance starting at 6:00 PM. We recommend arriving early to explore the art installations and food vendors."
      },
      {
        question: "Is there parking available?",
        answer: "Limited free parking is available on a first-come basis. We encourage using public transportation. The nearest subway stations are at 59th St-Columbus Circle and 72nd St."
      }
    ]
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: event.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied!",
        description: "Event link has been copied to your clipboard.",
      });
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    toast({
      title: isLiked ? "Removed from favorites" : "Added to favorites",
      description: isLiked ? "Event removed from your favorites." : "Event added to your favorites.",
    });
  };

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Image */}
        <div className="relative h-64 md:h-96 overflow-hidden">
          <img 
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          
          {/* Hero Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center space-x-2 mb-2">
                <Badge className="bg-white/20 text-white border-white/30">
                  {event.category}
                </Badge>
                {event.tags.slice(1, 3).map((tag) => (
                  <Badge key={tag} variant="outline" className="bg-white/10 text-white border-white/30">
                    {tag}
                  </Badge>
                ))}
              </div>
              <h1 className="text-3xl md:text-5xl font-bold mb-2 animate-fade-in">
                {event.title}
              </h1>
              <div className="flex items-center space-x-4 text-white/90">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{event.rating}</span>
                  <span>({event.reviews} reviews)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{event.attendees.toLocaleString()} attending</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex space-x-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleLike}
              className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
            >
              <Heart className={`h-4 w-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleShare}
              className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Event Details */}
              <Card className="shadow-soft border-0 animate-slide-up">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">Event Details</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">{event.date}</p>
                        <p className="text-sm text-muted-foreground">Date</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">{event.time}</p>
                        <p className="text-sm text-muted-foreground">Time</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">{event.location}</p>
                        <p className="text-sm text-muted-foreground">{event.venue}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Users className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">{event.attendees.toLocaleString()} attending</p>
                        <p className="text-sm text-muted-foreground">Expected attendance</p>
                      </div>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <div>
                    <h3 className="font-semibold mb-3">About This Event</h3>
                    <div className="prose prose-sm max-w-none text-muted-foreground">
                      {event.fullDescription.split('\n\n').map((paragraph, index) => (
                        <p key={index} className="mb-4 leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Highlights */}
              <Card className="shadow-soft border-0 animate-slide-up">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Event Highlights</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {event.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-muted-foreground">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Organizer Info */}
              <Card className="shadow-soft border-0 animate-slide-up">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Hosted By</h3>
                  <div className="flex items-center space-x-4">
                    <img 
                      src={event.organizer.avatar}
                      alt={event.organizer.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-lg">{event.organizer.name}</h4>
                      <p className="text-muted-foreground">{event.organizer.bio}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* FAQs */}
              <Card className="shadow-soft border-0 animate-slide-up">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Frequently Asked Questions</h3>
                  <Accordion type="single" collapsible className="w-full">
                    {event.faqs.map((faq, index) => (
                      <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger className="text-left">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent>
                          <p className="text-muted-foreground leading-relaxed">
                            {faq.answer}
                          </p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Get Pass Card */}
              <Card className="shadow-soft border-0 sticky top-24 animate-scale-in">
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <p className="text-3xl font-bold text-primary mb-1">{event.price}</p>
                    <p className="text-sm text-muted-foreground">Per person</p>
                  </div>
                  
                  <Button className="w-full bg-gradient-primary hover:opacity-90 transition-opacity mb-3">
                    Get Your Pass
                  </Button>
                  
                  <Button variant="outline" className="w-full">
                    Add to Calendar
                  </Button>
                  
                  <Separator className="my-4" />
                  
                  <div className="text-center text-sm text-muted-foreground">
                    <p>Free cancellation up to 24 hours before the event</p>
                  </div>
                </CardContent>
              </Card>

              {/* Location Map */}
              <Card className="shadow-soft border-0 animate-scale-in">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-3">Location</h4>
                  <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg h-48 flex items-center justify-center text-muted-foreground mb-3">
                    <MapPin className="h-8 w-8 mr-2" />
                    <span>Interactive Map View</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{event.location}</p>
                  <p className="text-sm text-muted-foreground">{event.venue}</p>
                  <Button variant="outline" className="w-full mt-3" size="sm">
                    Get Directions
                  </Button>
                </CardContent>
              </Card>

              {/* Social Share */}
              <Card className="shadow-soft border-0 animate-scale-in">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-3">Share This Event</h4>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      Facebook
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      Twitter
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      LinkedIn
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default EventDetail;