import { Activity } from "lucide-react";

const NutrientFacts = () => {
  return (
    <section className="bg-black py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Deep Dive into <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-500">
                Your Data
              </span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              We don`t just count calories. Bitewise breaks down your meal into
              micronutrients, identifying vitamins, minerals, and amino acids to
              ensure peak performance.
            </p>

            <div className="space-y-6">
              {[
                {
                  label: "Macro Precision",
                  val: "98%",
                  desc: "Accuracy in protein/carb/fat splits",
                },
                {
                  label: "Food Database",
                  val: "2M+",
                  desc: "Verified food items and counting",
                },
                {
                  label: "Analysis Speed",
                  val: "<2s",
                  desc: "From photo to full nutrition facts",
                },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-4 p-4 rounded-xl bg-gray-900 border border-gray-800 hover:border-gray-700 transition-colors"
                >
                  <div className="h-12 w-1 bg-linear-to-b from-emerald-500 to-blue-500 rounded-full" />
                  <div>
                    <div className="flex items-baseline space-x-3">
                      <span className="text-2xl font-bold text-white">
                        {stat.val}
                      </span>
                      <span className="text-sm font-semibold text-gray-300">
                        {stat.label}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">{stat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative w-full">
            {/* Card UI */}
            <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800 shadow-2xl relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    Daily Summary
                  </h3>
                  <p className="text-gray-500 text-sm">Today, 24 Oct</p>
                </div>
                <div className="bg-gray-800 p-2 rounded-lg">
                  <Activity className="text-emerald-500 h-6 w-6" />
                </div>
              </div>

              {/* Progress Bars */}
              <div className="space-y-6 mb-8">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">Protein</span>
                    <span className="text-emerald-400 font-bold">
                      145g / 180g
                    </span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[80%] rounded-full relative">
                      <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]"></div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">Carbs</span>
                    <span className="text-blue-400 font-bold">210g / 250g</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[84%] rounded-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">Fats</span>
                    <span className="text-purple-400 font-bold">45g / 65g</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 w-[69%] rounded-full"></div>
                  </div>
                </div>
              </div>

              {/* Circular Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/50 p-4 rounded-xl flex flex-col items-center justify-center border border-gray-800">
                  <span className="text-3xl font-bold text-white mb-1">
                    2,450
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-widest">
                    Calories
                  </span>
                </div>
                <div className="bg-black/50 p-4 rounded-xl flex flex-col items-center justify-center border border-gray-800">
                  <span className="text-3xl font-bold text-white mb-1">
                    3.2L
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-widest">
                    Water
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative BG element behind card */}
            <div className="absolute top-10 -right-10 w-full h-full bg-linear-to-bl from-emerald-500/20 to-purple-500/20 rounded-3xl blur-3xl z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NutrientFacts;
