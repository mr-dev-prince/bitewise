import {
  Activity,
  ChevronRight,
  Instagram,
  Linkedin,
  Twitter,
} from "lucide-react";
import React from "react";

const ComingSoon = () => {
  return (
    <section className="relative min-h-screen bg-black flex flex-col items-center justify-center px-4 overflow-hidden border-t border-gray-900">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[20%] left-[20%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[20%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="z-10 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-gray-900/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-800 mb-8">
          <Activity className="h-5 w-5 text-emerald-500" />
          <span className="text-gray-300 font-medium">Bitewise 2.0</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
          Cooking Up <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-cyan-500">
            Something Huge
          </span>
        </h1>

        <p className="text-xl text-gray-400 mb-10 leading-relaxed">
          We`re rebuilding the nutrition tracking experience from the ground up.
          Join the waitlist to get early access to the future of fitness.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-12">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 bg-gray-900/50 border border-gray-800 text-white px-6 py-4 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
          />
          <button className="bg-emerald-500 hover:bg-emerald-600 text-black font-bold py-4 px-8 rounded-xl transition-all hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] flex items-center justify-center gap-2">
            <span>Notify Me</span>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-6 text-gray-500">
          <a href="#" className="hover:text-white transition-colors">
            <Twitter className="h-6 w-6" />
          </a>
          <a href="#" className="hover:text-white transition-colors">
            <Instagram className="h-6 w-6" />
          </a>
          <a href="#" className="hover:text-white transition-colors">
            <Linkedin className="h-6 w-6" />
          </a>
        </div>

        <p className="mt-8 text-sm text-gray-600">
          © 2024 Bitewise Inc. All rights reserved.
        </p>
      </div>
    </section>
  );
};
export default ComingSoon;
