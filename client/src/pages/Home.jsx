import Container from "../components/common/Container";
import HomeBanner from "../components/HomeBanner";
import HomeCategory from "../components/HomeCategory";
import ProductCarosel from "../components/ProductCarosel";

const Home = () => {
  return (
    <>
      <HomeBanner />
      <HomeCategory />
      <ProductCarosel />
    </>
  );
};

export default Home;
