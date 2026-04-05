
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Download, Play, Users, Clock, Star } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Resources = () => {
  const resources = [
    {
      title: "Integrated Pest Management Guide",
      description: "Comprehensive guide to IPM techniques for common Indian crops including rice, wheat, and cotton.",
      type: "PDF Guide",
      duration: "45 min read",
      level: "Beginner",
      downloads: 1250,
      rating: 4.8,
      languages: ["Hindi", "English", "Telugu"]
    },
    {
      title: "Neem-Based Pesticide Preparation",
      description: "Step-by-step video tutorial on preparing effective neem-based pesticides at home.",
      type: "Video Tutorial",
      duration: "25 minutes",
      level: "Intermediate",
      downloads: 850,
      rating: 4.9,
      languages: ["Hindi", "English", "Tamil"]
    },
    {
      title: "Soil Health Assessment Toolkit",
      description: "Practical methods to test and improve soil health using natural and low-cost techniques.",
      type: "Interactive Tool",
      duration: "30 min read",
      level: "Beginner",
      downloads: 2100,
      rating: 4.7,
      languages: ["Hindi", "English", "Marathi"]
    },
    {
      title: "Crop Rotation Planning Calendar",
      description: "Regional crop rotation schedules optimized for different climate zones across India.",
      type: "Planning Tool",
      duration: "20 min read",
      level: "Intermediate",
      downloads: 960,
      rating: 4.6,
      languages: ["Hindi", "English", "Gujarati"]
    },
    {
      title: "Bio-Fertilizer Production Workshop",
      description: "Complete workshop recording on producing bio-fertilizers using local organic materials.",
      type: "Workshop Video",
      duration: "2 hours",
      level: "Advanced",
      downloads: 450,
      rating: 4.9,
      languages: ["Hindi", "English"]
    },
    {
      title: "Sustainable Water Management",
      description: "Techniques for efficient water usage and natural water conservation in agriculture.",
      type: "PDF Guide",
      duration: "35 min read",
      level: "Intermediate",
      downloads: 720,
      rating: 4.5,
      languages: ["Hindi", "English", "Bengali"]
    }
  ];

  const categories = ["All", "Pest Management", "Soil Health", "Bio-Fertilizers", "Water Management", "Crop Planning"];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Learning Resources</h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto">
            Access comprehensive guides, tutorials, and tools to help you transition to sustainable farming practices.
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
                className="mb-2"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {resource.type}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{resource.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg">{resource.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {resource.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{resource.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Download className="h-4 w-4" />
                      <span>{resource.downloads}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="outline" className="text-xs">
                      {resource.level}
                    </Badge>
                    <div className="flex flex-wrap gap-1">
                      {resource.languages.slice(0, 2).map((lang) => (
                        <Badge key={lang} variant="secondary" className="text-xs">
                          {lang}
                        </Badge>
                      ))}
                      {resource.languages.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{resource.languages.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      {resource.type.includes('Video') ? (
                        <>
                          <Play className="h-4 w-4 mr-1" />
                          Watch
                        </>
                      ) : (
                        <>
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </>
                      )}
                    </Button>
                    <Button size="sm" variant="outline">
                      <BookOpen className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-green-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Need Personalized Guidance?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join our expert-led workshops or connect with agricultural specialists for one-on-one support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-green-600 hover:bg-green-700">
              <Users className="mr-2 h-5 w-5" />
              Join Workshop
            </Button>
            <Button size="lg" variant="outline">
              Contact Expert
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Resources;
