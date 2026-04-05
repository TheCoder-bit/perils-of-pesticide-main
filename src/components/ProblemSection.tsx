
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, Droplets, Users, TrendingDown } from "lucide-react";

const ProblemSection = () => {
  const problems = [
    {
      icon: <TrendingDown className="h-8 w-8 text-red-500" />,
      title: "Soil Degradation",
      description: "Excessive chemical use has led to declining soil fertility and microbial diversity across Indian farmlands."
    },
    {
      icon: <AlertTriangle className="h-8 w-8 text-orange-500" />,
      title: "Health Hazards",
      description: "Farmers and consumers face serious health risks from pesticide residues and chemical exposure."
    },
    {
      icon: <Droplets className="h-8 w-8 text-blue-500" />,
      title: "Water Pollution",
      description: "Chemical runoff contaminates groundwater and water bodies, affecting entire ecosystems."
    },
    {
      icon: <Users className="h-8 w-8 text-purple-500" />,
      title: "Vulnerable Farmers",
      description: "Small and marginal farmers lack access to sustainable alternatives and proper training."
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            The Challenge We're Addressing
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            India's agricultural sector faces significant challenges due to the overuse of chemical 
            pesticides and fertilizers, affecting farmers, consumers, and the environment.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow border-0 shadow-md">
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  {problem.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {problem.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {problem.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 bg-red-50 border border-red-200 rounded-xl p-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-red-800 mb-4">
              The Urgent Need for Change
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-red-600 mb-2">86%</div>
                <p className="text-red-700">of farmers lack proper training on sustainable practices</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-600 mb-2">40%</div>
                <p className="text-red-700">increase in pesticide-resistant pests over the last decade</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-600 mb-2">60%</div>
                <p className="text-red-700">of agricultural land shows signs of chemical degradation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
