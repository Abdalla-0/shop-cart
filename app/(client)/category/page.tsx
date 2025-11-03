import CategoriesList from "@/components/application/Categories/CategoriesList";
import { Title } from "@/components/application/text";
import Container from "@/components/common/Container";
import { getCategories } from "@/sanity/queries";

const CategoriesPage = async () => {
  const categories = await getCategories();
  return (
    <div className="py-10">
      <Container>
        <Title>Products by Category</Title>
        <CategoriesList categories={categories} />
      </Container>
    </div>
  );
};

export default CategoriesPage;
