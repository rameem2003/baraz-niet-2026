import { ArrowLeft, ArrowRight, SlidersHorizontal } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from "./ui/carousel";

export const banners = [
  {
    id: 1,
    phase: "PHASE 04.9 / DROPS",
    category: "GLOBAL RELEASES",
    latency: "0.8MS",
    stock: "1,420 UNITS",
    eyebrow: "LIMITED PROTOCOL EVENT",
    offer: "SAVE UP TO 35%",
    title: "REENGINEERED REALITY",
    accent: "NEXT GEN",
    subtitle: "ELECTRONICS",
    description:
      "Zero-tolerance architectural hardware. Featuring the Titanium Frame Series, Spatial Acoustic Arrays, and Neural Engine Architecture available for immediate dispatch.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1920",
    primaryButton: "EXPLORE COLLECTION",
    secondaryButton: "SPECIFICATION MATRIX",
    promotion: "PRE-CALIBRATED APPARATUS • FLAGSHIP SERIES 2025",
  },
  {
    id: 2,
    phase: "PHASE 05.0 / ARRIVALS",
    category: "EXCLUSIVE COLLECTION",
    latency: "1.2MS",
    stock: "850 UNITS",
    eyebrow: "NEXT GENERATION TECHNOLOGY",
    offer: "SAVE UP TO 25%",
    title: "BEYOND THE",
    accent: "ORDINARY",
    subtitle: "EXPERIENCE",
    description:
      "Discover precision-engineered devices built for exceptional performance, futuristic aesthetics, and uncompromising quality.",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1920",
    primaryButton: "DISCOVER NOW",
    secondaryButton: "VIEW SPECIFICATIONS",
    promotion: "ADVANCED TECHNOLOGY • LIMITED EDITION 2025",
  },
  {
    id: 3,
    phase: "PHASE 05.0 / ARRIVALS",
    category: "EXCLUSIVE COLLECTION",
    latency: "1.2MS",
    stock: "850 UNITS",
    eyebrow: "NEXT GENERATION TECHNOLOGY",
    offer: "SAVE UP TO 25%",
    title: "BEYOND THE",
    accent: "ORDINARY",
    subtitle: "EXPERIENCE",
    description:
      "Discover precision-engineered devices built for exceptional performance, futuristic aesthetics, and uncompromising quality.",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1920",
    primaryButton: "DISCOVER NOW",
    secondaryButton: "VIEW SPECIFICATIONS",
    promotion: "ADVANCED TECHNOLOGY • LIMITED EDITION 2025",
  },
];

const SlideButtonComponent = () => {
  const { scrollNext, scrollPrev } = useCarousel();

  return (
    <div className="absolute bottom-8 right-6 md:right-14 z-20 flex gap-1.5">
      <button
        onClick={scrollPrev}
        className="h-16 w-16 flex items-center justify-center bg-white/10 text-white hover:bg-red-500 hover:text-black transition-colors"
      >
        <ArrowLeft size={24} strokeWidth={1.5} />
      </button>

      <button
        onClick={scrollNext}
        className="h-16 w-16 flex items-center justify-center bg-white/10 text-white hover:bg-red-500 hover:text-black transition-colors"
      >
        <ArrowRight size={24} strokeWidth={1.5} />
      </button>
    </div>
  );
};

const HomeBanner = () => {
  return (
    <>
      <Carousel
        plugins={[
          Autoplay({
            delay: 3000,
          }),
        ]}
        opts={{ loop: true }}
        className="w-full relative"
      >
        <CarouselContent>
          {banners.map((banner, i) => (
            <CarouselItem key={i}>
              <section className="relative min-h-[650px] h-[85vh] w-full overflow-hidden bg-[#111113] text-white">
                {/* Background Image */}
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-40"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#111113] via-[#111113]/90 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-transparent to-[#111113]/30" />

                {/* Main Content */}
                <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-10 lg:p-14">
                  {/* Top Information */}
                  <div className="flex justify-between items-center gap-4">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold tracking-widest">
                      <span className="bg-red-500 text-black px-3 py-2">
                        {banner.phase}
                      </span>
                      <span className="bg-white/10 text-white px-3 py-2">
                        {banner.category}
                      </span>
                    </div>

                    <div className="hidden sm:flex items-center gap-2 text-xs font-semibold tracking-wider text-gray-300">
                      LATENCY: {banner.latency}
                      <span className="w-1.5 h-1.5 bg-red-500" />
                      STOCKED: {banner.stock}
                    </div>
                  </div>

                  {/* Hero Text */}
                  <div className="max-w-5xl my-auto py-16">
                    <div className="flex items-center gap-3 mb-5 text-sm font-semibold tracking-wider">
                      <span className="text-red-500">{banner.eyebrow}</span>
                      <span className="w-16 h-px bg-red-500" />
                      <span className="bg-white/10 px-3 py-1 text-red-200">
                        {banner.offer}
                      </span>
                    </div>

                    <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
                      {banner.title}
                      <br />
                      <span className="text-red-300">{banner.accent}</span>{" "}
                      {banner.subtitle}
                    </h1>

                    <p className="mt-7 max-w-2xl text-base md:text-xl leading-relaxed text-gray-300">
                      {banner.description}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-4 mt-8">
                      <button className="flex items-center gap-3 bg-red-500 hover:bg-red-400 text-black font-bold px-8 py-5 transition-colors">
                        {banner.primaryButton}
                        <ArrowRight size={20} />
                      </button>

                      <button className="flex items-center gap-3 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-5 transition-colors">
                        <SlidersHorizontal size={19} />
                        {banner.secondaryButton}
                      </button>
                    </div>
                  </div>

                  {/* Bottom Information */}
                  <div className="flex justify-between items-end gap-4 pr-0 sm:pr-36">
                    <div>
                      <p className="text-xs font-bold tracking-widest text-gray-400 mb-2">
                        ACTIVE PROMOTION
                      </p>

                      <h3 className="font-serif text-lg md:text-2xl font-bold">
                        {banner.promotion}
                      </h3>
                    </div>
                  </div>
                </div>
              </section>
            </CarouselItem>
          ))}
        </CarouselContent>

        <SlideButtonComponent />
      </Carousel>
    </>
  );
};

export default HomeBanner;
