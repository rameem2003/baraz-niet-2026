import { Handbag, Heart, LayoutGrid } from "lucide-react";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import MobileSideMenu from "./MobileSideMenu";

const NavOptions = () => {
  return (
    <div className="w-1/2 md:w-2/12 flex items-center justify-end gap-3">
      <Heart className="text-white cursor-pointer" />
      <Handbag className="text-white cursor-pointer" />
      <Avatar>
        <AvatarImage
          src="https://github.com/shadcn.png"
          alt="@shadcn"
          className="grayscale"
        />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>

      <MobileSideMenu />
    </div>
  );
};

export default NavOptions;
