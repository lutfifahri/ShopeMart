import { Navbar } from '@/components/navbar'
import { PromoBanner } from '@/components/promo-banner'
import { ProductGrid } from '@/components/product-grid'
import { Footer } from '@/components/footer'
import { products } from '@/lib/data'
import { Flame, Sparkles, Tag } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Promo Banner */}
        <PromoBanner />

        <div className="mx-auto max-w-7xl px-4">
          {/* Categories Quick Access */}
          <section className="py-8">
            <div className="grid grid-cols-3 gap-4 md:grid-cols-6">
              {[
                { name: 'Flash Sale', icon: Flame, color: 'bg-red-100 text-red-600' },
                { name: 'Produk Baru', icon: Sparkles, color: 'bg-blue-100 text-blue-600' },
                { name: 'Promo Hari Ini', icon: Tag, color: 'bg-green-100 text-green-600' },
                { name: 'Gratis Ongkir', icon: Tag, color: 'bg-yellow-100 text-yellow-600' },
                { name: 'Voucher', icon: Tag, color: 'bg-purple-100 text-purple-600' },
                { name: 'Cashback', icon: Tag, color: 'bg-pink-100 text-pink-600' },
              ].map((item) => (
                <a
                  key={item.name}
                  href="#"
                  className="flex flex-col items-center gap-2 rounded-lg bg-card p-4 text-center shadow-sm transition-all hover:shadow-md"
                >
                  <div className={`rounded-full p-3 ${item.color}`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium text-foreground md:text-sm">
                    {item.name}
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* Flash Sale Products */}
          <section className="py-4">
            <div className="mb-6 flex items-center gap-3 rounded-lg bg-destructive px-4 py-3 text-destructive-foreground">
              <Flame className="h-6 w-6" />
              <h2 className="text-xl font-bold">Flash Sale</h2>
              <div className="ml-auto flex items-center gap-2">
                <span className="rounded bg-primary-foreground px-2 py-1 text-sm font-bold text-destructive">
                  02
                </span>
                <span>:</span>
                <span className="rounded bg-primary-foreground px-2 py-1 text-sm font-bold text-destructive">
                  15
                </span>
                <span>:</span>
                <span className="rounded bg-primary-foreground px-2 py-1 text-sm font-bold text-destructive">
                  30
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {products.slice(0, 6).map((product) => (
                <div key={product.id}>
                  <a href={`/product/${product.id}`} className="block">
                    <div className="group overflow-hidden rounded-lg border bg-card shadow-sm transition-all hover:shadow-lg">
                      <div className="relative aspect-square overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute left-2 top-2 rounded bg-destructive px-2 py-1 text-xs font-bold text-destructive-foreground">
                          -{Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)}%
                        </div>
                      </div>
                      <div className="p-3">
                        <h3 className="mb-2 line-clamp-2 min-h-[2.5rem] text-sm font-medium text-foreground">
                          {product.name}
                        </h3>
                        <span className="text-base font-bold text-primary">
                          Rp{product.price.toLocaleString('id-ID')}
                        </span>
                        <div className="mt-2">
                          <div className="h-2 overflow-hidden rounded-full bg-muted">
                            <div 
                              className="h-full bg-destructive" 
                              style={{ width: `${Math.min(90, (product.sold / 50) * 100)}%` }}
                            />
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Terjual {product.sold.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* All Products */}
          <ProductGrid products={products} title="Rekomendasi Untukmu" />
        </div>
      </main>

      <Footer />
    </div>
  )
}
