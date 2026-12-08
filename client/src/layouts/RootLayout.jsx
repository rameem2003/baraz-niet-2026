import { Outlet } from "react-router";
import Navber from "../components/shared/Navber";
const RootLayout = () => {
  return (
    <>
     <Navber/>
      <Outlet/>
    </>
  );
};

export default RootLayout;
