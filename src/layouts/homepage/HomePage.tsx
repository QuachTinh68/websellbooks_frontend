import React from "react";
import Banner from "./components/Banner";
import Carousel from "./components/Carousel";
import ListBook from "../product/ListBook";
import { useParams } from "react-router-dom";

interface HomePageProps {
  keyword: string;
}

function HomePage({ keyword }: HomePageProps) {
  const { categoryId } = useParams();
  let categoryIdNumber = 0;
  try {
    categoryIdNumber = parseInt(categoryId + "");
  } catch (error) {
    categoryIdNumber = 0;
    console.log(error);
  }
  if (Number.isNaN(categoryIdNumber)) {
    categoryIdNumber = 0;
  }

  return (
    <div>
      <Banner />
      <Carousel />
      <ListBook keyword={keyword} categoryId={categoryIdNumber} />
    </div>
  );
}

export default HomePage;
