import React, { useEffect } from "react";
import SummerOutfitPromo from "./Hero";
import LiveMoveThrive from "./LiveMoveThrive";
import Banner from "./Banner";
import ShopOnOur from "./Shoponour";
import EyeCatching from "./EyeCatching";
import Hero2 from "./Hero2";
import { useDispatch, useSelector } from "react-redux";
import { fetchHeroes } from "../store/slice/heroSlice";
import VideoBanner from "./VideoBanner";
import HomeProductCard from "./ProductCard";
function Home() {
  const { heroImages } = useSelector((state) => state.hero);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchHeroes());
  }, [dispatch]);

  return (
    <>

      <Hero2 heroImages={heroImages} />
      <LiveMoveThrive />
      <HomeProductCard />
      {/* <Banner /> */}
      <ShopOnOur />
      {/* <VideoBanner /> */}
      <EyeCatching />
    </>
  );
}

export default Home;
