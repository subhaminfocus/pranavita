import { BarChart3, Users, TrendingUp, Package, FileText, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';

/**
 * Lab Portal Preview Component
 * 
 * This demonstrates the B2B side of InviLab where labs can:
 * - View their bookings and revenue
 * - Update test prices and availability
 * - Upload reports for patients
 * - See analytics and feedback
 * 
 * Note: This is a preview component. Access via special route or admin login.
 */
export default function LabPortalPreview() {
  const stats = [
    { label: 'Today\'s Bookings', value: 24, change: '+12%', icon: Users, color: '#2F80ED' },
    { label: 'Revenue (MTD)', value: '₹1.2L', change: '+18%', icon: TrendingUp, color: '#00BFA6' },
    { label: 'Pending Reports', value: 8, change: '-3', icon: FileText, color: '#FFA500' },
    { label: 'Active Tests', value: 42, change: '+5', icon: Package, color: '#9C27B0' },
  ];

  const recentBookings = [
    {
      id: 'INV24501',
      patient: 'Rahul S.',
      test: 'CBC',
      time: '09:00 AM',
      status: 'Confirmed',
      amount: 199,
    },
    {
      id: 'INV24502',
      patient: 'Priya K.',
      test: 'Thyroid Profile',
      time: '10:30 AM',
      status: 'Sample Collected',
      amount: 249,
    },
    {
      id: 'INV24503',
      patient: 'Amit P.',
      test: 'Lipid Profile',
      time: '11:00 AM',
      status: 'Pending',
      amount: 299,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-gray-900">Lab Portal</h1>
            <p className="text-sm text-gray-600">Thyrocare - Koramangala</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-[#00BFA6]">NABL Certified</Badge>
            <Button variant="outline" size="sm" className="rounded-xl">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="p-5 border-gray-200">
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${stat.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: stat.color }} />
                  </div>
                  <Badge
                    variant="secondary"
                    className="text-xs"
                    style={{
                      backgroundColor: stat.change.startsWith('+') ? '#00BFA620' : '#FF6B6B20',
                      color: stat.change.startsWith('+') ? '#00BFA6' : '#FF6B6B',
                    }}
                  >
                    {stat.change}
                  </Badge>
                </div>
                <div className="text-2xl mb-1" style={{ color: stat.color }}>
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Bookings */}
          <Card className="lg:col-span-2 p-6 border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-gray-900">Today's Bookings</h2>
              <Button variant="outline" size="sm" className="rounded-xl">
                View All
              </Button>
            </div>

            <div className="space-y-3">
              {recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-gray-900">{booking.patient}</span>
                      <Badge
                        variant="secondary"
                        className={
                          booking.status === 'Confirmed'
                            ? 'bg-[#00BFA6]/20 text-[#00BFA6]'
                            : booking.status === 'Sample Collected'
                            ? 'bg-blue-100 text-blue-600'
                            : 'bg-orange-100 text-orange-600'
                        }
                      >
                        {booking.status}
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      {booking.test} • {booking.time}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">ID: {booking.id}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[#00BFA6] mb-2">₹{booking.amount}</div>
                    <Button size="sm" className="bg-[#2F80ED] hover:bg-[#2F80ED]/90 rounded-lg">
                      Upload Report
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Actions */}
          <Card className="p-6 border-gray-200">
            <h2 className="text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Button className="w-full justify-start bg-[#2F80ED] hover:bg-[#2F80ED]/90 rounded-xl">
                <FileText className="w-4 h-4 mr-2" />
                Upload Reports
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start rounded-xl"
              >
                <Package className="w-4 h-4 mr-2" />
                Update Test Prices
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start rounded-xl"
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                View Analytics
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start rounded-xl"
              >
                <Users className="w-4 h-4 mr-2" />
                Customer Feedback
              </Button>
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
              <h3 className="text-sm mb-2">💡 Pro Tip</h3>
              <p className="text-xs text-gray-600">
                Labs with faster TAT and higher ratings get priority placement in search results
              </p>
            </div>
          </Card>
        </div>

        {/* Revenue Chart Placeholder */}
        <Card className="mt-6 p-6 border-gray-200">
          <h2 className="text-gray-900 mb-4">Revenue Trends</h2>
          <div className="h-64 bg-gradient-to-br from-[#2F80ED]/10 to-[#00BFA6]/10 rounded-xl flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">Chart visualization would go here</p>
              <p className="text-sm text-gray-500">Using recharts library in production</p>
            </div>
          </div>
        </Card>

        {/* Footer Info */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>InviLab Lab Portal • Commission: 5-8% per booking</p>
          <p>For support, contact: labs@invilab.com</p>
        </div>
      </div>
    </div>
  );
}
