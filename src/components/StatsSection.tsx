
import { TrendingUp, Users, Leaf, Award } from "lucide-react";

const StatsSection = () => {
  const stats = [
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      number: "50,000+",
      label: "Farmers Educated",
      description: "Farmers trained in sustainable practices across India"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-green-600" />,
      number: "75%",
      label: "Chemical Reduction",
      description: "Average reduction in chemical pesticide usage"
    },
    {
      icon: <Leaf className="h-8 w-8 text-orange-600" />,
      number: "2.5M",
      label: "Acres Converted",
      description: "Agricultural land converted to sustainable practices"
    },
    {
      icon: <Award className="h-8 w-8 text-purple-600" />,
      number: "95%",
      label: "Success Rate",
      description: "Farmers reporting improved yields and soil health"
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Impact by the Numbers
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Real results from our sustainable agriculture initiatives across India
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="bg-gray-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                {stat.number}
              </div>
              <div className="text-xl font-semibold text-white mb-2">
                {stat.label}
              </div>
              <p className="text-gray-400 text-sm">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
