import React from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { Button } from "./ui/button";
import { LayoutGrid } from "lucide-react";
import { menuItems } from "../data/menu-items";
import { Link } from "react-router";

const MobileSideMenu = () => {
  return (
    <div className="md:hidden block">
      <Sheet>
        <SheetTrigger
          render={<LayoutGrid className="text-white cursor-pointer" />}
        />
        <SheetContent className="bg-[#131315]">
          <SheetHeader>
            <div className=" w-1/2 md:w-2/12">
              <h1 className=" text-white font-bold text-xl">Baraz</h1>
            </div>
          </SheetHeader>
          <div className="grid flex-1 auto-rows-min gap-6 px-4">
            <nav className="w-full">
              <ul className=" flex flex-col items-start justify-start gap-4">
                {menuItems.map((l, i) => (
                  <Link
                    key={i}
                    className=" block text-left text-white text-base"
                    to={l.url}
                  >
                    {l.label}
                  </Link>
                ))}
              </ul>
            </nav>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileSideMenu;
