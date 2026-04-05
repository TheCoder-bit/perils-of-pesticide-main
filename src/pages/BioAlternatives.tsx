
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Leaf, Download, AlertTriangle, CheckCircle, Play } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const BioAlternatives = () => {
  const pesticides = [
    {
      name: "Chlorpyrifos",
      usage: "85% of cotton farmers",
      healthRisk: "High",
      environmentalImpact: "Very High",
      alternatives: ["Neem Oil", "Bacillus thuringiensis", "Pheromone Traps"]
    },
    {
      name: "Cypermethrin",
      usage: "70% of vegetable farmers",
      healthRisk: "Medium",
      environmentalImpact: "High",
      alternatives: ["Botanical Extracts", "Beneficial Insects", "Soap Solution"]
    },
    {
      name: "Imidacloprid",
      usage: "60% of rice farmers",
      healthRisk: "High",
      environmentalImpact: "Very High",
      alternatives: ["Neem Cake", "Trichoderma", "Yellow Sticky Traps"]
    },
    {
      name: "Glyphosate",
      usage: "55% of wheat farmers",
      healthRisk: "Very High",
      environmentalImpact: "High",
      alternatives: ["Manual Weeding", "Mulching", "Cover Crops"]
    }
  ];

  const videos = [
    {
      title: "Neem-Based Pesticide Preparation at Home",
      duration: "15:23",
      views: "250K",
      thumbnail: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      title: "Integrated Pest Management Techniques",
      duration: "22:45",
      views: "180K",
      thumbnail: "https://images.unsplash.com/photo-1518495973542-4542c06a5843",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      title: "Bio-Fertilizer Production Workshop",
      duration: "45:12",
      views: "95K",
      thumbnail: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      title: "Soil Health Management Naturally",
      duration: "18:30",
      views: "320K",
      thumbnail: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86",
      youtubeId: "dQw4w9WgXcQ"
    }
  ];

  const textbooks = [
    {
      title: "Pesticide Alternatives Handbook",
      author: "Dr. Rajesh Kumar",
      pages: 245,
      language: "Hindi & English",
      downloadCount: 15000,
      fileSize: "8.5 MB"
    },
    {
      title: "Integrated Pest Management Guide",
      author: "Agricultural Research Institute",
      pages: 180,
      language: "Multiple Languages",
      downloadCount: 22000,
      fileSize: "6.2 MB"
    },
    {
      title: "Bio-Fertilizers and Soil Health",
      author: "Dr. Priya Sharma",
      pages: 320,
      language: "English",
      downloadCount: 8500,
      fileSize: "12.1 MB"
    },
    {
      title: "Sustainable Farming Practices",
      author: "Ministry of Agriculture",
      pages: 156,
      language: "Hindi",
      downloadCount: 35000,
      fileSize: "4.8 MB"
    }
  ];

  const handleVideoPlay = (youtubeId: string) => {
    window.open(`https://www.youtube.com/watch?v=${youtubeId}`, '_blank');
  };

  const handleDownload = (filename: string) => {
    // In a real app, this would trigger actual file download
    console.log(`Downloading: ${filename}`);
    alert(`Starting download of ${filename}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Bio-Alternatives & Education</h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto">
            Discover natural alternatives to chemical pesticides and learn through expert videos and comprehensive resources.
          </p>
        </div>
      </section>

      {/* Most Used Pesticides Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Most Used Pesticides & Their Alternatives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pesticides.map((pesticide, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg text-red-600">{pesticide.name}</CardTitle>
                    <Badge variant="destructive" className="text-xs">
                      {pesticide.usage}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Health Risk:</span>
                      <Badge variant={pesticide.healthRisk === 'Very High' ? 'destructive' : pesticide.healthRisk === 'High' ? 'destructive' : 'secondary'}>
                        {pesticide.healthRisk}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Environmental Impact:</span>
                      <Badge variant="destructive">
                        {pesticide.environmentalImpact}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-green-700 mb-2">Safe Alternatives:</p>
                      <div className="flex flex-wrap gap-1">
                        {pesticide.alternatives.map((alt, altIndex) => (
                          <Badge key={altIndex} variant="outline" className="text-xs border-green-500 text-green-700">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            {alt}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Educational Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.map((video, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow overflow-hidden">
                <div className="relative">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <Button
                      size="lg"
                      className="bg-red-600 hover:bg-red-700"
                      onClick={() => handleVideoPlay(video.youtubeId)}
                    >
                      <Play className="h-6 w-6 mr-2" />
                      Watch Video
                    </Button>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-sm mb-2 line-clamp-2">{video.title}</h3>
                  <p className="text-xs text-gray-500">{video.views} views</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Downloadable Textbooks Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Downloadable Textbooks & Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {textbooks.map((book, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Download className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{book.title}</CardTitle>
                      <CardDescription>by {book.author}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Pages:</span>
                        <span className="ml-2 font-medium">{book.pages}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Size:</span>
                        <span className="ml-2 font-medium">{book.fileSize}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Language:</span>
                        <span className="ml-2 font-medium">{book.language}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Downloads:</span>
                        <span className="ml-2 font-medium">{book.downloadCount.toLocaleString()}</span>
                      </div>
                    </div>
                    <Button 
                      className="w-full mt-4"
                      onClick={() => handleDownload(book.title)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-green-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Make the Switch?
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Join thousands of farmers who have successfully transitioned to sustainable practices.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Join Workshop
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
              Get Expert Support
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BioAlternatives;
