import { Camera, ChevronRight, Zap } from "lucide-react";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black pt-20">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px]" />
      </div>
      <div className="relative px-[10vw] w-full sm:px-6 lg:px-[10vw] flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 text-center md:text-left z-10">
          <div className="inline-flex items-center space-x-2 bg-gray-900/50 rounded-full px-4 py-1.5 border border-gray-800 mb-8 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-sm text-gray-300 font-medium">
              AI-Powered Nutrition Tracking
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
            Eat Smart. <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-cyan-500">
              Build Strong.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-lg mx-auto md:mx-0">
            Snap a photo of your meal and let Bitewise instantly calculate
            macros, calories, and micronutrients. The future of fitness is
            visual.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <button className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-linear-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-black font-bold py-4 px-8 rounded-xl transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_40px_rgba(16,185,129,0.5)] transform hover:-translate-y-1">
              <Camera className="h-5 w-5" />
              <span>Scan Meal Now</span>
            </button>
            <button className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gray-900 border border-gray-700 hover:border-emerald-500/50 text-white font-semibold py-4 px-8 rounded-xl transition-all">
              <span>View Demo</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-10 flex items-center justify-center md:justify-start space-x-6 text-gray-500 text-sm">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-8 w-8 rounded-full border-2 border-black bg-gray-700 flex items-center justify-center text-xs text-white overflow-hidden`}
                >
                  <Image
                    width={600}
                    height={600}
                    src={`https://randomuser.me/api/portraits/men/${
                      30 + i
                    }.jpg`}
                    alt="User"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
            <p>Trusted by 10,000+ athletes</p>
          </div>
        </div>
        <div className="md:w-1/2 mt-16 md:mt-0 relative">
          <div className="relative z-10 transform md:rotate-[-5deg] hover:rotate-0 transition-all duration-500">
            <div className="bg-gray-900 rounded-2xl p-4 border border-gray-800 shadow-2xl">
              <Image
                width={600}
                height={600}
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"
                alt="Healthy Bowl"
                className="rounded-xl w-full h-64 object-cover mb-4"
              />
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="text-white font-bold text-lg">
                    Quinoa Power Bowl
                  </h3>
                  <span className="text-emerald-400 font-mono text-sm">
                    640 kcal
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-gray-800 rounded-lg p-2 text-center">
                    <div className="text-xs text-gray-400">Protein</div>
                    <div className="text-white font-bold">42g</div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-2 text-center">
                    <div className="text-xs text-gray-400">Carbs</div>
                    <div className="text-white font-bold">65g</div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-2 text-center">
                    <div className="text-xs text-gray-400">Fats</div>
                    <div className="text-white font-bold">18g</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -right-8 top-10 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-gray-700 shadow-xl animate-bounce duration-3000">
              <div className="flex items-center space-x-3">
                <div className="bg-emerald-500/20 p-2 rounded-full">
                  <Zap className="h-5 w-5 text-emerald-500" />
                </div>
                <div>
                  <div className="text-xs text-gray-400">Energy</div>
                  <div className="text-white font-bold">High</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
