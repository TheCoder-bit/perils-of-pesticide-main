
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const handleDemoClick = () => {
    console.log("Demo video clicked");
    // In a real app, this would open a video modal or navigate to a demo page
    alert("Demo video will be available soon!");
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="mb-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                🌱 Sustainable Agriculture Initiative
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Growing a{" "}
              <span className="text-green-600 relative">
                Healthier
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-green-300"
                  viewBox="0 0 100 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 8c20-4 40-4 60 0 15 3 25 3 34 0"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              Future Through Sustainable Farming
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Empowering Indian farmers with knowledge, bio-alternatives, and sustainable practices 
              to reduce chemical dependency while improving crop yields and soil health.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/resources">
                <Button size="lg" className="w-full sm:w-auto bg-green-600 hover:bg-green-700">
                  Start Learning
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto group"
                onClick={handleDemoClick}
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Watch Demo
              </Button>
            </div>
            
            <div className="mt-12 grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">50K+</div>
                <div className="text-sm text-gray-600">Farmers Reached</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">75%</div>
                <div className="text-sm text-gray-600">Chemical Reduction</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">200+</div>
                <div className="text-sm text-gray-600">Success Stories</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-green-400 to-green-600 p-8 shadow-2xl">
              <div className="w-full h-full bg-white rounded-xl p-6 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07"
                  alt="Healthy crops growing in sustainable farmland"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-orange-400 rounded-full p-4 shadow-lg">
              <div className="text-white font-bold text-center">
                <div className="text-lg">100%</div>
                <div className="text-xs">Natural</div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-blue-500 rounded-full p-4 shadow-lg">
              <div className="text-white font-bold text-center">
                <div className="text-lg">Safe</div>
                <div className="text-xs">Methods</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
