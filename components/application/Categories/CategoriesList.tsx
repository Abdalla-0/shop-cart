import CategoryCard from "@/components/application/Categories/CategoryCard";
import { Category } from "@/sanity.types";
interface Props {
  categories: Category[];
}

const CategoriesList = ({ categories }: Props) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 py-10">
      {categories &&
        categories.map((category: Category) => (
          <CategoryCard key={category._id} category={category} />
        ))}
    </div>
  );
};

export default CategoriesList;
