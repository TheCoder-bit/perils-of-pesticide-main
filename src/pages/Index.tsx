
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, Users, BookOpen, TrendingUp, ChevronRight, Sprout, Shield, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import StatsSection from "@/components/StatsSection";

const Index = () => {
  const handleWorkshopClick = () => {
    console.log("Workshop button clicked");
    // In a real app, this would navigate to workshops or open a form
    alert("Workshop registration will be available soon!");
  };

  const handleSupportClick = () => {
    console.log("Support button clicked");
    // In a real app, this would open a contact form or chat
    alert("Support contact form will be available soon!");
  };

  const handleDemoClick = () => {
    console.log("Demo button clicked");
    // In a real app, this would play a demo video
    alert("Demo video will be available soon!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Header />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <StatsSection />
      
      {/* Quick Access Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Start Your Sustainable Journey Today
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Access resources, learn from experts, and connect with a community of farmers embracing sustainable practices.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-green-500">
            <CardHeader>
              <div className="flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-green-600" />
                <div>
                  <CardTitle className="text-lg">Learning Resources</CardTitle>
                  <CardDescription>Comprehensive guides and tutorials</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Access our extensive library of sustainable farming techniques, pest management strategies, and soil health improvement methods.
              </p>
              <Link to="/resources">
                <Button variant="outline" className="w-full group">
                  Explore Resources
                  <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-blue-500">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Sprout className="h-8 w-8 text-blue-600" />
                <div>
                  <CardTitle className="text-lg">Bio-Alternatives</CardTitle>
                  <CardDescription>Natural farming solutions</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Discover neem-based pesticides, bio-fertilizers, and integrated pest management solutions for healthier crops.
              </p>
              <Link to="/bio-alternatives">
                <Button variant="outline" className="w-full group">
                  View Alternatives
                  <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-orange-500">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Users className="h-8 w-8 text-orange-600" />
                <div>
                  <CardTitle className="text-lg">Success Stories</CardTitle>
                  <CardDescription>Real farmer experiences</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Read inspiring stories from farmers who have successfully transitioned to sustainable agricultural practices.
              </p>
              <Link to="/success-stories">
                <Button variant="outline" className="w-full group">
                  Read Stories
                  <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-green-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Join the Sustainable Agriculture Movement</h2>
          <p className="text-xl mb-8 text-green-100">
            Together, we can build a healthier future for our farmers, consumers, and environment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto" onClick={handleWorkshopClick}>
              Attend Workshops
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-green-600"
              onClick={handleSupportClick}
            >
              Get Support
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
