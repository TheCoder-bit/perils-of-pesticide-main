
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Leaf, Users, Award, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const SolutionSection = () => {
  const solutions = [
    {
      icon: <BookOpen className="h-10 w-10 text-blue-600" />,
      title: "Education & Awareness",
      description: "Interactive workshops and multilingual content to educate farmers about sustainable practices and the risks of chemical overuse.",
      features: ["Local language resources", "Hands-on workshops", "Expert guidance", "Community learning"],
      color: "blue"
    },
    {
      icon: <Leaf className="h-10 w-10 text-green-600" />,
      title: "Bio-Alternatives",
      description: "Promoting natural solutions like neem-based pesticides, bio-fertilizers, and Integrated Pest Management techniques.",
      features: ["Neem-based pesticides", "Organic fertilizers", "IPM techniques", "Natural soil enhancers"],
      color: "green"
    },
    {
      icon: <Users className="h-10 w-10 text-purple-600" />,
      title: "Community Building",
      description: "Creating networks of farmers to share experiences, success stories, and best practices for sustainable agriculture.",
      features: ["Farmer networks", "Success stories", "Peer support", "Knowledge sharing"],
      color: "purple"
    },
    {
      icon: <Award className="h-10 w-10 text-orange-600" />,
      title: "Trust & Demonstration",
      description: "Building confidence through field demonstrations, partnerships with universities, and documented results.",
      features: ["Field demonstrations", "University partnerships", "Research-backed methods", "Proven results"],
      color: "orange"
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Our Comprehensive Solution
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A multi-faceted approach that addresses education, provides alternatives, 
            builds community, and establishes trust through proven results.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <Card key={index} className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
              <CardHeader className={`bg-${solution.color}-50 pb-4`}>
                <div className="flex items-start gap-4">
                  <div className={`bg-${solution.color}-100 p-3 rounded-lg`}>
                    {solution.icon}
                  </div>
                  <div>
                    <CardTitle className="text-xl text-gray-900 mb-2">
                      {solution.title}
                    </CardTitle>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {solution.description}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-2 mb-6">
                  {solution.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2">
                      <div className={`w-2 h-2 bg-${solution.color}-500 rounded-full`}></div>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full group">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            Ready to Transform Your Farming Practices?
          </h3>
          <p className="text-green-100 mb-6 max-w-2xl mx-auto">
            Join thousands of farmers who have already made the transition to sustainable, 
            profitable, and environmentally-friendly agriculture.
          </p>
          <Link to="/workshops">
            <Button size="lg" variant="secondary" className="mr-4">
              Join a Workshop
            </Button>
          </Link>
          <Link to="/resources">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
              Access Resources
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
