import Header from "../components/Header";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import Categories from "../components/Categories";
import ProductList from "@/components/ProductList";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <SearchBar />
      <Categories />
<ProductList />
    </>
  );
}