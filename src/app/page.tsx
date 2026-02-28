import { Hero } from "@/components/sections/Hero"
import { ServicesHighlight } from "@/components/sections/ServicesHighlight"
import { StatsCounter } from "@/components/sections/StatsCounter"
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel"
import { InstagramFeed } from "@/components/sections/InstagramFeed"
import { CtaBanner } from "@/components/sections/CtaBanner"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <ServicesHighlight />
      <StatsCounter />
      <TestimonialCarousel />
      <InstagramFeed />
      <CtaBanner />
    </div>
  );
}
