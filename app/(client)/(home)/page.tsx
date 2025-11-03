import Container from "@/components/common/Container";
import Banner from "./_components/Banner";
import ProductGrid from "@/components/application/Product/ProductGrid";
import HomeCategories from "./_components/HomeCategories";
import { getCategories } from "@/sanity/queries";
import ShopByBrands from "@/components/application/Shop/ShopByBrands";
import LatestBlog from "@/components/application/Blogs/LatestBlog";

export default async function Home() {
  const categories = await getCategories(6);
  return (
    <Container className="bg-shop-light-pink">
      <Banner />
      <ProductGrid />
      <HomeCategories categories={categories} />
      <ShopByBrands />
      <LatestBlog />
    </Container>
  );
}
