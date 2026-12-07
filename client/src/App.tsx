import { Route, Routes } from "react-router";
import Shop from "./pages/Shop";
import Home from "./pages/Home";

const App = () => {
  return (
    <Routes>
      <Route>
        <Route index element={<Home />} />
        <Route path="/shop" element={<Shop />} />
      </Route>
    </Routes>
  );
};

export default App;
