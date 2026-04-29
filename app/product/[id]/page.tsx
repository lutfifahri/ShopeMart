'use client'

import { useState, use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Heart, Minus, Plus, Share2, ShoppingCart, Star, Truck } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { products, formatPrice } from '@/lib/data'

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const product = products.find((p) => p.id === id)
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
          <h1 className="text-2xl font-bold text-foreground">Produk Tidak Ditemukan</h1>
          <Link href="/">
            <Button>Kembali ke Beranda</Button>
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const images = [product.image, product.image, product.image, product.image]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-6">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-primary">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/" className="hover:text-primary">
                {product.category}
              </Link>
            </li>
            <li>/</li>
            <li className="text-foreground">{product.name}</li>
          </ol>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-card">
              <Image
                src={images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {discount > 0 && (
                <Badge className="absolute left-4 top-4 bg-destructive text-destructive-foreground">
                  -{discount}%
                </Badge>
              )}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square overflow-hidden rounded-lg border-2 transition-all ${
                    selectedImage === index
                      ? 'border-primary'
                      : 'border-transparent hover:border-primary/50'
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="mb-2 text-balance text-2xl font-bold text-foreground md:text-3xl">
                {product.name}
              </h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{product.rating}</span>
                  <span>(128 ulasan)</span>
                </div>
                <span>|</span>
                <span>{product.sold.toLocaleString()} terjual</span>
              </div>
            </div>

            {/* Price */}
            <div className="rounded-lg bg-muted/50 p-4">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-primary">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-lg text-muted-foreground line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <Badge variant="destructive">-{discount}%</Badge>
                  </>
                )}
              </div>
            </div>

            {/* Shipping */}
            <div className="flex items-start gap-3 rounded-lg border p-4">
              <Truck className="h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-medium text-foreground">Gratis Ongkir</p>
                <p className="text-sm text-muted-foreground">
                  Estimasi tiba 2-3 hari kerja
                </p>
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Jumlah</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-lg border">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <span className="text-sm text-muted-foreground">
                  Stok: {product.stock}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button size="lg" variant="outline" className="flex-1 gap-2">
                <ShoppingCart className="h-5 w-5" />
                Tambah ke Keranjang
              </Button>
              <Button size="lg" className="flex-1">
                Beli Sekarang
              </Button>
              <Button size="lg" variant="outline" className="shrink-0">
                <Heart className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="shrink-0">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Description */}
            <div className="space-y-3 border-t pt-6">
              <h2 className="text-lg font-semibold text-foreground">Deskripsi Produk</h2>
              <p className="leading-relaxed text-muted-foreground">
                {product.description}
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4 text-sm">
                <div className="flex justify-between rounded-lg bg-muted/50 p-3">
                  <span className="text-muted-foreground">Kategori</span>
                  <span className="font-medium text-foreground">{product.category}</span>
                </div>
                <div className="flex justify-between rounded-lg bg-muted/50 p-3">
                  <span className="text-muted-foreground">Stok</span>
                  <span className="font-medium text-foreground">{product.stock} unit</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-16">
          <h2 className="mb-6 text-xl font-bold text-foreground">Produk Serupa</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {products
              .filter((p) => p.category === product.category && p.id !== product.id)
              .slice(0, 6)
              .map((p) => (
                <Link key={p.id} href={`/product/${p.id}`}>
                  <div className="group overflow-hidden rounded-lg border bg-card transition-all hover:shadow-lg">
                    <div className="relative aspect-square overflow-hidden">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="mb-2 line-clamp-2 text-sm font-medium text-foreground">
                        {p.name}
                      </h3>
                      <span className="font-bold text-primary">{formatPrice(p.price)}</span>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
