import React from "react";
import { Card, CardFooter, CardHeader } from "./ui/card";
import { Heart, ShoppingBag } from "lucide-react";
import { Button } from "./ui/button";

const ProductCard = ({ product }) => {
  return (
    <Card className=" w-full md:w-[24%] h-full p-4 bg-[#353437] gap-0 m-0">
      <div className=" flex items-center justify-between">
        <h4 className=" text-sm font-bold text-white">{product.badge}</h4>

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
        <h2 className=" text-xl text-white font-bold">{product.name}</h2>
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
  );
};

export default ProductCard;
