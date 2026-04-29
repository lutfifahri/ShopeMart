import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">
              ShopMart
            </h3>
            <p className="text-sm text-muted-foreground">
              Platform e-commerce terpercaya dengan jutaan produk berkualitas
              dan harga terbaik. Belanja mudah, aman, dan nyaman.
            </p>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">
              Layanan Pelanggan
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary">
                  Pusat Bantuan
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Cara Belanja
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Pengiriman
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Pengembalian
                </Link>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">
              Tentang Kami
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary">
                  Tentang ShopMart
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Karir
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Syarat & Ketentuan
                </Link>
              </li>
            </ul>
          </div>

          {/* Payment */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">
              Pembayaran
            </h3>
            <div className="flex flex-wrap gap-2">
              <div className="rounded bg-muted px-3 py-2 text-xs font-medium text-muted-foreground">
                VISA
              </div>
              <div className="rounded bg-muted px-3 py-2 text-xs font-medium text-muted-foreground">
                Mastercard
              </div>
              <div className="rounded bg-muted px-3 py-2 text-xs font-medium text-muted-foreground">
                BCA
              </div>
              <div className="rounded bg-muted px-3 py-2 text-xs font-medium text-muted-foreground">
                Mandiri
              </div>
              <div className="rounded bg-muted px-3 py-2 text-xs font-medium text-muted-foreground">
                GoPay
              </div>
              <div className="rounded bg-muted px-3 py-2 text-xs font-medium text-muted-foreground">
                OVO
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 ShopMart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
