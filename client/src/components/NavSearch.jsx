import { Input } from "./ui/input";
import { Search } from "lucide-react";

const NavSearch = () => {
  return (
    <div className="w-6/12 hidden md:block relative">
      {/* <input
        type="text"
        placeholder="Search flagship phones, smartwatches, consoles, audio..."
      /> */}

      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white" />

      <Input
        className="bg-black placeholder:text-white pl-10"
        type="text"
        placeholder="Search flagship phones, smartwatches, consoles, audio..."
      />
    </div>
  );
};

export default NavSearch;
