'use client'

import Link from 'next/link'
import { Search, ShoppingCart, User, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useState } from 'react'

export function Navbar() {
  const [cartCount] = useState(3)

  return (
    <header className="sticky top-0 z-50 w-full bg-primary shadow-md">
      <div className="mx-auto max-w-7xl px-4">
        {/* Top bar */}
        <div className="hidden border-b border-primary-foreground/20 py-2 text-xs text-primary-foreground/80 md:flex md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <span>Download App</span>
            <span>|</span>
            <span>Ikuti Kami</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Bantuan</span>
            <span>|</span>
            <span>Bahasa Indonesia</span>
          </div>
        </div>

        {/* Main navbar */}
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground">
              <span className="text-xl font-bold text-primary">S</span>
            </div>
            <span className="hidden text-xl font-bold text-primary-foreground sm:block">
              ShopMart
            </span>
          </Link>

          {/* Search bar */}
          <div className="flex flex-1 items-center gap-2 md:max-w-xl">
            <div className="relative flex-1">
              <Input
                type="search"
                placeholder="Cari produk..."
                className="h-10 w-full rounded-sm border-none bg-primary-foreground pr-10 text-foreground placeholder:text-muted-foreground"
              />
              <Button
                size="sm"
                className="absolute right-1 top-1/2 h-8 -translate-y-1/2 rounded-sm bg-primary hover:bg-primary/90"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Cart */}
            <Link href="/#">
              <Button
                variant="ghost"
                size="icon"
                className="relative text-primary-foreground hover:bg-primary-foreground/10"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-foreground text-xs font-medium text-primary">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>

            {/* User menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <User className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link href="/login">Masuk</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/login">Daftar</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/admin">Dashboard Admin</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile menu */}
            <Button
              variant="ghost"
              size="icon"
              className="text-primary-foreground hover:bg-primary-foreground/10 md:hidden"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Categories */}
        <nav className="hidden border-t border-primary-foreground/20 md:block">
          <ul className="flex items-center gap-6 py-2 text-sm text-primary-foreground">
            <li>
              <Link href="/" className="hover:text-primary-foreground/80">
                Semua Kategori
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-primary-foreground/80">
                Electronics
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-primary-foreground/80">
                Fashion
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-primary-foreground/80">
                Sports
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-primary-foreground/80">
                Home
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
