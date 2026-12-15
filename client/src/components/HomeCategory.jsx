import React from "react";
import SectionTitle from "./SectionTitle";
import Container from "./common/Container";
import { Card, CardDescription, CardTitle } from "./ui/card";
import { MoveUpRight } from "lucide-react";

const DUMMY_CATEGORIES = [
  {
    id: 1,
    name: "Electronics",
    image: "/images/electronics.jpg",
  },
  {
    id: 2,
    name: "Clothing",
    image: "/images/clothing.jpg",
  },
  {
    id: 3,
    name: "Home & Kitchen",
    image: "/images/home-kitchen.jpg",
  },
  {
    id: 4,
    name: "Books",
    image: "/images/books.jpg",
  },
  {
    id: 5,
    name: "Toys",
    image: "/images/toys.jpg",
  },
  {
    id: 6,
    name: "Sports",
    image: "/images/sports.jpg",
  },
  {
    id: 7,
    name: "Beauty",
    image: "/images/beauty.jpg",
  },
  {
    id: 8,
    name: "Automotive",
    image: "/images/automotive.jpg",
  },
];

const HomeCategory = () => {
  return (
    <section className=" bg-[#1C1B1D] py-10">
      <Container>
        <SectionTitle subTitle="Our Categories" title="Browse by Category" />

        {/* flex for 4 items in a row in xl, 3 in lg, 2 in md, and 1 in sm */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-1">
          {DUMMY_CATEGORIES.map((category) => (
            <Card key={category.id} className="bg-gray-800 p-6 gap-0">
              <div className=" flex items-center justify-between mb-7">
                <h5 className="text-xs text-white ">{category.id}</h5>

                <MoveUpRight size={20} className=" text-white text-xs" />
              </div>
              <CardTitle className="text-[24px] mb-0 text-white font-bold">
                {category.name}
              </CardTitle>
              <CardDescription className=" text-white text-xs font-normal">
                SILICO-TECH
              </CardDescription>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default HomeCategory;
