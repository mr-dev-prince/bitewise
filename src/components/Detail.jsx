import { Camera, Activity, PieChart } from "lucide-react";

const Details = () => {
  const steps = [
    {
      icon: <Camera className="h-8 w-8 text-emerald-400" />,
      title: "Snap",
      desc: "Take a photo of your meal or upload from your gallery.",
      color: "from-emerald-400/20 to-emerald-400/5",
    },
    {
      icon: <Activity className="h-8 w-8 text-blue-400" />,
      title: "Analyze",
      desc: "AI identifies ingredients and estimates portion sizes instantly.",
      color: "from-blue-400/20 to-blue-400/5",
    },
    {
      icon: <PieChart className="h-8 w-8 text-purple-400" />,
      title: "Track",
      desc: "Get a detailed breakdown of macros and micros synced to your log.",
      color: "from-purple-400/20 to-purple-400/5",
    },
  ];

  return (
    <section className="bg-black py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            How Bitewise Works
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Precision nutrition tracking in three simple steps. No more manual
            entry, no more guessing.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              <div
                className={`absolute inset-0 bg-linear-to-b ${step.color} rounded-2xl transform transition-transform group-hover:scale-105 opacity-0 group-hover:opacity-100 duration-500`}
              />
              <div className="relative bg-gray-900 border border-gray-800 p-8 rounded-2xl h-full hover:border-gray-700 transition-colors">
                <div className="bg-gray-800 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Details;
