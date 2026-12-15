import React from "react";
import Container from "./common/Container";
import SectionTitle from "./SectionTitle";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  ShoppingBag,
  SlidersHorizontal,
} from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from "./ui/carousel";
import { Card, CardFooter, CardHeader } from "./ui/card";
import { Button } from "./ui/button";

export const products = [
  {
    id: 1,
    badge: "NEW / 3NM A18 PRO",
    category: "SMARTPHONE",
    specification: "256GB / TITANIUM",
    name: "IPHONE 16 PRO MAX",
    price: 1199,
    priceBDT: 145000,
    image: "/products/iphone-16-pro-max.jpg",
    isFavorite: false,
  },
  {
    id: 2,
    badge: "NEW / SNAPDRAGON 8 ELITE",
    category: "SMARTPHONE",
    specification: "256GB / TITANIUM",
    name: "SAMSUNG S25 ULTRA",
    price: 1299,
    priceBDT: 158000,
    image: "/products/samsung-s25-ultra.jpg",
    isFavorite: false,
  },
  {
    id: 3,
    badge: "FLAGSHIP / A18 PRO",
    category: "SMARTPHONE",
    specification: "128GB / TITANIUM",
    name: "IPHONE 16 PRO",
    price: 999,
    priceBDT: 122000,
    image: "/products/iphone-16-pro.jpg",
    isFavorite: false,
  },
  {
    id: 4,
    badge: "NEW / GOOGLE AI",
    category: "SMARTPHONE",
    specification: "256GB / OBSIDIAN",
    name: "GOOGLE PIXEL 9 PRO XL",
    price: 1099,
    priceBDT: 135000,
    image: "/products/pixel-9-pro-xl.jpg",
    isFavorite: false,
  },
  {
    id: 5,
    badge: "FLAGSHIP / SNAPDRAGON",
    category: "SMARTPHONE",
    specification: "512GB / BLACK",
    name: "ONEPLUS 13",
    price: 899,
    priceBDT: 110000,
    image: "/products/oneplus-13.jpg",
    isFavorite: false,
  },
  {
    id: 6,
    badge: "NEW / DIMENSITY 9400",
    category: "SMARTPHONE",
    specification: "512GB / BLACK",
    name: "XIAOMI 15 ULTRA",
    price: 1099,
    priceBDT: 132000,
    image: "/products/xiaomi-15-ultra.jpg",
    isFavorite: false,
  },
  {
    id: 7,
    badge: "PRO / A18 CHIP",
    category: "SMARTPHONE",
    specification: "128GB / DESERT TITANIUM",
    name: "IPHONE 16",
    price: 799,
    priceBDT: 98000,
    image: "/products/iphone-16.jpg",
    isFavorite: false,
  },
  {
    id: 8,
    badge: "NEW / SNAPDRAGON 8 ELITE",
    category: "SMARTPHONE",
    specification: "256GB / CERAMIC",
    name: "SAMSUNG Z FOLD 6",
    price: 1899,
    priceBDT: 225000,
    image: "/products/samsung-z-fold-6.jpg",
    isFavorite: false,
  },
  {
    id: 9,
    badge: "FLAGSHIP / GOOGLE AI",
    category: "SMARTPHONE",
    specification: "128GB / PORCELAIN",
    name: "GOOGLE PIXEL 9",
    price: 799,
    priceBDT: 97000,
    image: "/products/pixel-9.jpg",
    isFavorite: false,
  },
  {
    id: 10,
    badge: "NEW / SNAPDRAGON 8 GEN 3",
    category: "SMARTPHONE",
    specification: "256GB / TITANIUM",
    name: "ASUS ROG PHONE 9",
    price: 1099,
    priceBDT: 134000,
    image: "/products/rog-phone-9.jpg",
    isFavorite: false,
  },
  {
    id: 11,
    badge: "FLAGSHIP / A18 CHIP",
    category: "SMARTPHONE",
    specification: "128GB / ULTRAMARINE",
    name: "IPHONE 16 PLUS",
    price: 899,
    priceBDT: 108000,
    image: "/products/iphone-16-plus.jpg",
    isFavorite: false,
  },
  {
    id: 12,
    badge: "NEW / SNAPDRAGON 8 ELITE",
    category: "SMARTPHONE",
    specification: "256GB / SILVER SHADOW",
    name: "SAMSUNG S25 PLUS",
    price: 999,
    priceBDT: 120000,
    image: "/products/samsung-s25-plus.jpg",
    isFavorite: false,
  },
];

const SlideButtonComponent = () => {
  const { scrollNext, scrollPrev } = useCarousel();

  return (
    <div className="absolute top-[-80px] right-0 z-20 flex gap-1.5">
      <button
        onClick={scrollPrev}
        className="h-12 w-12 flex items-center justify-center bg-white/10 text-white hover:bg-red-500 hover:text-black transition-colors"
      >
        <ArrowLeft size={24} strokeWidth={1.5} />
      </button>

      <button
        onClick={scrollNext}
        className="h-12 w-12 flex items-center justify-center bg-white/10 text-white hover:bg-red-500 hover:text-black transition-colors"
      >
        <ArrowRight size={24} strokeWidth={1.5} />
      </button>
    </div>
  );
};

const ProductCarosel = () => {
  return (
    <section className="bg-[#131315] py-10 relative">
      <Container>
        <div className=" flex items-center justify-between">
          <SectionTitle subTitle="FRESH DEPLOYMENTS" title="NEW ARRIVALS" />
        </div>

        <div className=" mt-8">
          <Carousel
            plugins={[
              Autoplay({
                delay: 3000,
              }),
            ]}
            opts={{ loop: true, align: "start" }}
            className="w-full"
          >
            <CarouselContent className="">
              {products.map((product, i) => (
                <CarouselItem
                  key={product.id}
                  className=" basis-12/12 sm:basis-6/12 lg:basis-3/12 pl-2"
                  //   className="basis-full sm:basis-1/2 lg:basis-1/4 pl-4"
                >
                  <Card className=" w-full h-full p-4 bg-[#353437] gap-0 m-0">
                    <div className=" flex items-center justify-between">
                      <h4 className=" text-sm font-bold text-white">
                        {product.badge}
                      </h4>

                      <Heart />
                    </div>

                    <img
                      className=" h-[192px] w-full mt-2"
                      src="https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-17.jpg"
                      alt="image"
                    />
                    <div className=" mt-4">
                      <h5 className=" text-sm text-white">
                        {product.category} / {product.specification}
                      </h5>
                    </div>
                    <CardHeader className=" p-0 mt-2">
                      <h2 className=" text-xl text-white font-bold">
                        {product.name}
                      </h2>
                    </CardHeader>

                    <CardFooter className=" p-0 mt-4 flex items-center justify-between gap-4">
                      <div className=" flex gap-4 items-center justify-between">
                        <span className=" text-lg font-bold text-red-300">
                          ${product.price}
                        </span>
                        <span className=" text-lg font-bold text-white">
                          ৳{product.priceBDT}
                        </span>
                      </div>

                      <Button>
                        {" "}
                        <ShoppingBag /> Add{" "}
                      </Button>
                    </CardFooter>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>

            <SlideButtonComponent />
          </Carousel>
        </div>
      </Container>
    </section>
  );
};

export default ProductCarosel;
