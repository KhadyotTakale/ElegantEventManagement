import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import {
  Calendar,
  MapPin,
  Users,
  ChevronRight,
  Star,
  Search,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <Layout>
      <div className="min-h-screen bg-background">
        <div className="bg-gradient-primary text-white py-20 px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Discover Local Events
          </h1>
          <p className="text-lg md:text-2xl max-w-2xl mx-auto mb-6">
            A platform to explore shop-hosted events around you.
          </p>
          <Button
            size="lg"
            className="bg-white text-primary hover:opacity-90"
            onClick={() => navigate("/events")}
          >
            Explore Events <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold text-center mb-10">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <Card className="shadow-soft hover:shadow-medium transition-all">
              <CardContent className="py-8">
                <Search className="h-8 w-8 mx-auto text-primary mb-4" />
                <CardTitle>Browse Shops</CardTitle>
                <p className="text-muted-foreground mt-2">
                  Find local shops hosting unique events.
                </p>
              </CardContent>
            </Card>
            <Card className="shadow-soft hover:shadow-medium transition-all">
              <CardContent className="py-8">
                <Calendar className="h-8 w-8 mx-auto text-primary mb-4" />
                <CardTitle>Check Events</CardTitle>
                <p className="text-muted-foreground mt-2">
                  View event details, dates, and locations.
                </p>
              </CardContent>
            </Card>
            <Card className="shadow-soft hover:shadow-medium transition-all">
              <CardContent className="py-8">
                <Users className="h-8 w-8 mx-auto text-primary mb-4" />
                <CardTitle>Get Involved</CardTitle>
                <p className="text-muted-foreground mt-2">
                  Join events, meet people, and have fun!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="bg-muted py-16 px-4">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Why Choose Us?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 shadow-sm">
                <CardTitle className="mb-2">Easy to Use</CardTitle>
                <p className="text-muted-foreground">
                  No login required, just browse and explore.
                </p>
              </Card>
              <Card className="p-6 shadow-sm">
                <CardTitle className="mb-2">Shop-Driven Events</CardTitle>
                <p className="text-muted-foreground">
                  Unique, community-focused experiences.
                </p>
              </Card>
              <Card className="p-6 shadow-sm">
                <CardTitle className="mb-2">Built for You</CardTitle>
                <p className="text-muted-foreground">
                  Smooth UI, mobile-friendly, and fast.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;
