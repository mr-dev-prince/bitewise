import Image from "next/image";
import { ChevronRight } from "lucide-react";

const BodyBuilders = () => {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=600",
      category: "Hypertrophy",
      name: "Marcus R.",
    },
    {
      url: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80&w=600",
      category: "Strength",
      name: "David K.",
    },
    {
      url: "https://images.unsplash.com/photo-1616279967983-ec413476e824?auto=format&fit=crop&q=80&w=600",
      category: "Endurance",
      name: "Sarah J.",
    },
    {
      url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=600",
      category: "Athletics",
      name: "Elena M.",
    },
  ];

  return (
    <section className="bg-gray-900 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Built for Builders
            </h2>
            <p className="text-gray-400">
              Join the community of serious athletes optimizing their fuel.
            </p>
          </div>
          <button className="hidden md:flex text-emerald-400 hover:text-emerald-300 items-center space-x-2 font-medium">
            <span>View Community</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-2xl h-80 md:h-96 cursor-pointer"
            >
              <Image
                width={600}
                height={600}
                src={img.url}
                alt={img.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <span className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1 block">
                  {img.category}
                </span>
                <h3 className="text-white text-xl font-bold">{img.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BodyBuilders;
