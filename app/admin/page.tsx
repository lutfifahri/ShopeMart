import { CreditCard, DollarSign, Package, ShoppingCart, TrendingUp, Users } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { products, orders, payments, suppliers, formatPrice } from '@/lib/data'

const stats = [
  {
    name: 'Total Pendapatan',
    value: formatPrice(45750000),
    change: '+12.5%',
    icon: DollarSign,
    color: 'text-green-600 bg-green-100',
  },
  {
    name: 'Total Pesanan',
    value: '1,234',
    change: '+8.2%',
    icon: ShoppingCart,
    color: 'text-blue-600 bg-blue-100',
  },
  {
    name: 'Total Produk',
    value: products.length.toString(),
    change: '+3 baru',
    icon: Package,
    color: 'text-purple-600 bg-purple-100',
  },
  {
    name: 'Total Supplier',
    value: suppliers.length.toString(),
    change: '+1 baru',
    icon: Users,
    color: 'text-orange-600 bg-orange-100',
  },
]

export default function AdminDashboard() {
  const recentOrders = orders.slice(0, 5)
  const totalRevenue = payments
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Selamat datang kembali, Admin! Berikut ringkasan bisnis Anda.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardContent className="flex items-center gap-4 p-6">
              <div className={`rounded-full p-3 ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.name}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="flex items-center gap-1 text-xs text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  {stat.change}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Pesanan Terbaru</CardTitle>
            <CardDescription>5 pesanan terakhir dari pelanggan</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div>
                    <p className="font-medium text-foreground">{order.id}</p>
                    <p className="text-sm text-muted-foreground">{order.customer}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-foreground">
                      {formatPrice(order.total)}
                    </p>
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                        order.status === 'delivered'
                          ? 'bg-green-100 text-green-700'
                          : order.status === 'shipped'
                          ? 'bg-blue-100 text-blue-700'
                          : order.status === 'processing'
                          ? 'bg-yellow-100 text-yellow-700'
                          : order.status === 'cancelled'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Payment Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Ringkasan Pembayaran</CardTitle>
            <CardDescription>Status pembayaran bulan ini</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-lg bg-green-50 p-4">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-green-600" />
                  <span className="font-medium text-green-700">Selesai</span>
                </div>
                <span className="text-lg font-bold text-green-700">
                  {formatPrice(totalRevenue)}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-yellow-50 p-4">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-yellow-600" />
                  <span className="font-medium text-yellow-700">Pending</span>
                </div>
                <span className="text-lg font-bold text-yellow-700">
                  {formatPrice(
                    payments
                      .filter((p) => p.status === 'pending')
                      .reduce((sum, p) => sum + p.amount, 0)
                  )}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-red-50 p-4">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-red-600" />
                  <span className="font-medium text-red-700">Refunded</span>
                </div>
                <span className="text-lg font-bold text-red-700">
                  {formatPrice(
                    payments
                      .filter((p) => p.status === 'refunded')
                      .reduce((sum, p) => sum + p.amount, 0)
                  )}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
