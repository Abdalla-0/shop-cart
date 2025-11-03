import { Category } from "@/sanity.types";
import { Title } from "../text";
import Link from "next/link";

interface Props {
  category: Category;
}

const CategoryCard = ({ category }: Props) => {
  return (
    <Link
      href={`/category/${category.slug?.current}`}
      className="p-8 bg-shop_light_pink rounded-md"
    >
      <Title className="text-lg sm:text-2xl text-center text-shop_orange">
        {category.title}
      </Title>
    </Link>
  );
};

export default CategoryCard;
