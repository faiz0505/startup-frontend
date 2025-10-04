import Link from "next/link";
import Image from "next/image";
import { categories } from "@/lib/helpers/categories";

export default function CategoriesSection() {
  const filterCategories = categories.filter((cat) => cat.isFeatured);
  return (
    <section className="max-w-7xl mx-auto p-4 mt-8 space-y-4">
      <h2 className="text-lg font-semibold">Shop by categories</h2>

      <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 2xl:grid-cols-10 gap-4 md:gap-6">
        {filterCategories.map((category) => (
          <Link
            key={category.slug}
            href={`/categories/${category.slug}`}
            className="group flex flex-col items-center transition-all duration-300 hover:-translate-y-1"
          >
            <figure className="rounded-full bg-primary/10 group-hover:scale-110 transition-transform duration-300 mb-3 relative w-full md:w-20 aspect-square overflow-hidden flex justify-center items-center">
              <Image
                src={category.image || "/placeholder.svg"}
                alt={category.name}
                height={35}
                width={35}
                className="h-auto w-auto"
              />
            </figure>

            <h3 className="font-medium text-xs line-clamp-2 text-center mb-1">
              {category.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
