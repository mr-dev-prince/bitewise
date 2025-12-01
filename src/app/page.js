import BodyBuilders from "@/components/BodyBuilders";
import Details from "@/components/Detail";
import Hero from "@/components/Hero";
import NutrientFacts from "@/components/NutrientsFact";

export default function Home() {
  return (
    <div>
      <Hero />
      <Details />
      <BodyBuilders />
      <NutrientFacts />
    </div>
  );
}
