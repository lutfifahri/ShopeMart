import { ProductCard } from '@/components/product-card'
import { type Product } from '@/lib/data'

interface ProductGridProps {
  products: Product[]
  title?: string
}

export function ProductGrid({ products, title }: ProductGridProps) {
  return (
    <section className="py-8">
      {title && (
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground md:text-2xl">
            {title}
          </h2>
          <a
            href="#"
            className="text-sm font-medium text-primary hover:underline"
          >
            Lihat Semua
          </a>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
