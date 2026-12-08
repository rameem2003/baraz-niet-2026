import { Link } from "react-router";
import { menuItems } from "../../data/menu-items";
import Container from "../common/Container";
import Navmenu from "../Navmenu";
import NavSearch from "../NavSearch";
import NavOptions from "../NavOptions";

const Navber = () => {
  return (
    <header className=" bg-[#131315] py-4">
      <Container>
        <section className=" flex items-center justify-between">
          <div className=" w-1/2 md:w-2/12">
            <h1 className=" text-white font-bold text-xl">Baraz</h1>
          </div>

          <Navmenu />

          <NavSearch />
          <NavOptions />
        </section>
      </Container>
    </header>
  );
};

export default Navber;
