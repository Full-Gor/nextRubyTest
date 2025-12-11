import Link from 'next/link';
import Image from 'next/image';
import { Category } from '@/lib/api';

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link href={`/categories/${category.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
        <div className="relative h-40 bg-gray-100">
          <Image
            src={category.image_url || '/placeholder.png'}
            alt={category.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-20 transition-opacity" />
          <div className="absolute inset-0 flex items-center justify-center">
            <h3 className="text-xl font-bold text-white text-center px-4">
              {category.name}
            </h3>
          </div>
        </div>
        <div className="p-4">
          <p className="text-gray-600 text-sm line-clamp-2">
            {category.description}
          </p>
        </div>
      </div>
    </Link>
  );
}
