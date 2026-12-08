import { Route, Routes } from "react-router";
import Shop from "./pages/Shop";
import Home from "./pages/Home";
import RootLayout from "./layouts/RootLayout";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<RootLayout/>}>
        <Route index element={<Home />} />
        <Route path="/shop" element={<Shop />} />
      </Route>
    </Routes>
  );
};

export default App;
