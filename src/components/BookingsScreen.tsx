import { useState } from 'react';
import { Calendar, Clock, Download, MapPin, Star, FileText } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import SecondOpinionDialog from './SecondOpinionDialog';

interface BookingsScreenProps {
  onNavigate: (screen: string) => void;
}

const upcomingBookings = [
  {
    id: 1,
    bookingId: 'INV24501',
    testName: 'Complete Blood Count (CBC)',
    labName: 'Thyrocare',
    date: '2 Nov 2025',
    time: '09:00 AM - 10:00 AM',
    address: '123 Koramangala, Bangalore',
    status: 'Confirmed',
    amount: 199,
  },
  {
    id: 2,
    bookingId: 'INV24502',
    testName: 'Thyroid Profile',
    labName: 'Dr. Lal PathLabs',
    date: '5 Nov 2025',
    time: '10:00 AM - 11:00 AM',
    address: '123 Koramangala, Bangalore',
    status: 'Pending',
    amount: 249,
  },
];

const completedBookings = [
  {
    id: 3,
    bookingId: 'INV24321',
    testName: 'Lipid Profile',
    labName: 'Metropolis Healthcare',
    date: '15 Oct 2025',
    status: 'Report Ready',
    amount: 299,
    reportUrl: '#',
    rating: 0,
  },
  {
    id: 4,
    bookingId: 'INV24289',
    testName: 'HbA1c (Diabetes)',
    labName: 'SRL Diagnostics',
    date: '8 Oct 2025',
    status: 'Completed',
    amount: 279,
    reportUrl: '#',
    rating: 5,
  },
  {
    id: 5,
    bookingId: 'INV24201',
    testName: 'Vitamin D',
    labName: 'Thyrocare',
    date: '22 Sep 2025',
    status: 'Completed',
    amount: 199,
    reportUrl: '#',
    rating: 4,
  },
];

export default function BookingsScreen({ onNavigate }: BookingsScreenProps) {
  const [selectedRating, setSelectedRating] = useState<{ [key: number]: number }>({});
  const [secondOpinionOpen, setSecondOpinionOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState('');

  const handleDownloadReport = (bookingId: string) => {
    // Simulate download
    alert(`Downloading report for ${bookingId}`);
  };

  const handleSecondOpinion = (reportName: string) => {
    setSelectedReport(reportName);
    setSecondOpinionOpen(true);
  };

  return (
    <div className="min-h-screen pb-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2F80ED] to-[#00BFA6] px-6 py-6 rounded-b-3xl">
        <h1 className="text-white text-2xl mb-1">My Bookings</h1>
        <p className="text-white/90 text-sm">Track your tests and reports</p>
      </div>

      <div className="px-6 -mt-4">
        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white rounded-2xl p-1 shadow-sm">
            <TabsTrigger value="upcoming" className="rounded-xl">
              Upcoming
            </TabsTrigger>
            <TabsTrigger value="completed" className="rounded-xl">
              Completed
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="mt-6 space-y-4">
            {upcomingBookings.length > 0 ? (
              upcomingBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-gray-900">{booking.testName}</h3>
                        <Badge
                          className={
                            booking.status === 'Confirmed'
                              ? 'bg-[#00BFA6]'
                              : 'bg-orange-500'
                          }
                        >
                          {booking.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{booking.labName}</p>
                      <p className="text-xs text-gray-500">
                        Booking ID: {booking.bookingId}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg text-[#00BFA6]">₹{booking.amount}</div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-3 space-y-2 mb-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-700">{booking.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-700">{booking.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-700">{booking.address}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1 rounded-xl"
                      onClick={() => alert('Reschedule feature')}
                    >
                      Reschedule
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                      onClick={() => alert('Cancel booking')}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
                <div className="text-4xl mb-4">📅</div>
                <h3 className="text-gray-900 mb-2">No Upcoming Bookings</h3>
                <p className="text-gray-600 mb-6">
                  Book a test to start tracking your health
                </p>
                <Button
                  onClick={() => onNavigate('home')}
                  className="bg-[#2F80ED] hover:bg-[#2F80ED]/90 rounded-xl"
                >
                  Browse Tests
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="completed" className="mt-6 space-y-4">
            {completedBookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-gray-900">{booking.testName}</h3>
                      <Badge
                        className={
                          booking.status === 'Report Ready'
                            ? 'bg-[#00BFA6]'
                            : 'bg-gray-500'
                        }
                      >
                        {booking.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{booking.labName}</p>
                    <p className="text-xs text-gray-500">
                      {booking.date} • ID: {booking.bookingId}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg text-gray-700">₹{booking.amount}</div>
                  </div>
                </div>

                {booking.status === 'Report Ready' && (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-3 mb-3">
                    <div className="flex items-center gap-2 text-green-700 mb-2">
                      <FileText className="w-4 h-4" />
                      <span className="text-sm">Your report is ready!</span>
                    </div>
                  </div>
                )}

                <div className="flex gap-2 mb-3">
                  <Button
                    onClick={() => handleDownloadReport(booking.bookingId)}
                    className="flex-1 bg-[#2F80ED] hover:bg-[#2F80ED]/90 rounded-xl"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Report
                  </Button>
                  <Button
                    onClick={() => handleSecondOpinion(booking.testName)}
                    variant="outline"
                    className="rounded-xl px-4"
                  >
                    Second Opinion
                  </Button>
                </div>

                {booking.rating === 0 ? (
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-sm text-gray-600 mb-2">Rate your experience:</p>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() =>
                            setSelectedRating({ ...selectedRating, [booking.id]: star })
                          }
                          className="hover:scale-110 transition-transform"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              (selectedRating[booking.id] || 0) >= star
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Your rating:</span>
                    <div className="flex gap-1">
                      {[...Array(booking.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4">
          <h3 className="text-gray-900 mb-2">💡 Track Your Health Journey</h3>
          <p className="text-sm text-gray-600 mb-3">
            View your HealthScore and see how your recent tests impact your overall health
          </p>
          <Button
            onClick={() => onNavigate('healthscore')}
            className="w-full bg-[#2F80ED] hover:bg-[#2F80ED]/90 rounded-xl"
          >
            View HealthScore
          </Button>
        </div>
      </div>

      <SecondOpinionDialog
        isOpen={secondOpinionOpen}
        onClose={() => setSecondOpinionOpen(false)}
        reportName={selectedReport}
      />
    </div>
  );
}
