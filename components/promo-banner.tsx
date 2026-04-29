'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const banners = [
  {
    id: 1,
    title: 'Flash Sale!',
    subtitle: 'Diskon hingga 70%',
    description: 'Belanja sekarang dan nikmati penawaran terbaik',
    bgColor: 'bg-gradient-to-r from-primary to-accent',
  },
  {
    id: 2,
    title: 'Gratis Ongkir',
    subtitle: 'Minimal pembelian Rp100.000',
    description: 'Berlaku untuk seluruh Indonesia',
    bgColor: 'bg-gradient-to-r from-accent to-primary',
  },
  {
    id: 3,
    title: 'Produk Baru',
    subtitle: 'Koleksi Terbaru 2024',
    description: 'Temukan produk-produk trending',
    bgColor: 'bg-gradient-to-r from-primary/90 to-primary',
  },
]

export function PromoBanner() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const prev = () => setCurrent((c) => (c - 1 + banners.length) % banners.length)
  const next = () => setCurrent((c) => (c + 1) % banners.length)

  return (
    <div className="relative overflow-hidden">
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner) => (
          <div
            key={banner.id}
            className={`min-w-full ${banner.bgColor} px-4 py-12 md:py-16`}
          >
            <div className="mx-auto max-w-7xl text-center text-primary-foreground">
              <p className="mb-2 text-sm font-medium uppercase tracking-wider opacity-90 md:text-base">
                {banner.subtitle}
              </p>
              <h2 className="mb-4 text-balance text-3xl font-bold md:text-5xl">
                {banner.title}
              </h2>
              <p className="mb-6 text-lg opacity-90">{banner.description}</p>
              <Button
                size="lg"
                variant="secondary"
                className="font-semibold"
              >
                Belanja Sekarang
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation */}
      <Button
        variant="ghost"
        size="icon"
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30"
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30"
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all ${
              index === current
                ? 'w-6 bg-primary-foreground'
                : 'w-2 bg-primary-foreground/50'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
