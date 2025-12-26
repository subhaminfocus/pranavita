import { useState } from 'react';
import { ArrowLeft, Star, Video, Calendar, Clock, FileText, ChevronRight, CheckCircle2, Info, MessageCircle, Phone, Award, TrendingUp, Filter } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Textarea } from './ui/textarea';
import { mockPathologists, consultationSlots } from './mockData';

interface PathologistBookingScreenProps {
  onBack: () => void;
  onProceedToPayment: (data: any) => void;
}

const mockReports = [
  { id: 1, name: 'Complete Blood Count (CBC)', date: '15 Oct 2025', bookingId: 'INV24321', category: 'Blood Test', abnormalValues: 2 },
  { id: 2, name: 'HbA1c (Diabetes)', date: '8 Oct 2025', bookingId: 'INV24289', category: 'Diabetes', abnormalValues: 1 },
  { id: 3, name: 'Lipid Profile', date: '22 Sep 2025', bookingId: 'INV24201', category: 'Heart Health', abnormalValues: 0 },
  { id: 4, name: 'Thyroid Profile', date: '10 Sep 2025', bookingId: 'INV24156', category: 'Hormone Test', abnormalValues: 1 },
];

type ConsultationType = 'report-explanation' | 'general-query' | 'follow-up';

export default function PathologistBookingScreen({ onBack, onProceedToPayment }: PathologistBookingScreenProps) {
  const [selectedPathologist, setSelectedPathologist] = useState<any>(null);
  const [showBookingDialog, setShowBookingDialog] = useState(false);
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState('2 Nov 2025');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [consultationType, setConsultationType] = useState<ConsultationType>('report-explanation');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const handleSelectPathologist = (pathologist: any) => {
    setSelectedPathologist(pathologist);
    setShowBookingDialog(true);
  };

  const handleConfirmBooking = () => {
    if (consultationType === 'report-explanation' && !selectedReport) {
      alert('Please select a report to discuss');
      return;
    }
    
    if (!selectedSlot) {
      alert('Please select a time slot');
      return;
    }

    const bookingData = {
      type: 'pathologist_consultation',
      pathologist: selectedPathologist,
      consultationType,
      report: selectedReport,
      date: selectedDate,
      time: selectedSlot,
      notes: additionalNotes,
      amount: selectedPathologist.consultationFee,
    };

    setShowBookingDialog(false);
    onProceedToPayment(bookingData);
  };

  const nextWeekDates = [
    { date: '2 Nov', day: 'Sat', full: '2 Nov 2025' },
    { date: '3 Nov', day: 'Sun', full: '3 Nov 2025' },
    { date: '4 Nov', day: 'Mon', full: '4 Nov 2025' },
    { date: '5 Nov', day: 'Tue', full: '5 Nov 2025' },
    { date: '6 Nov', day: 'Wed', full: '6 Nov 2025' },
  ];

  const filteredPathologists = mockPathologists.filter(p => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'available-today') return p.nextAvailable.includes('Today');
    if (selectedFilter === 'high-rated') return p.rating >= 4.8;
    if (selectedFilter === 'experienced') return p.experience >= 18;
    return true;
  });

  return (
    <div className="min-h-screen pb-20 bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2F80ED] to-[#00BFA6] px-6 py-6 rounded-b-3xl sticky top-0 z-10 shadow-lg">
        <button onClick={onBack} className="mb-4">
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        <h1 className="text-white text-2xl mb-1">Consult a Pathologist</h1>
        <p className="text-white/90 text-sm">Get expert help understanding your reports</p>
      </div>

      {/* Info Banners */}
      <div className="px-6 -mt-4 mb-4 space-y-3">
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
          <h3 className="text-gray-900 mb-2 flex items-center gap-2">
            <Video className="w-5 h-5 text-[#2F80ED]" />
            Video Consultation Available
          </h3>
          <p className="text-sm text-gray-600">
            Connect with certified pathologists via video call to discuss your diagnostic reports in detail
          </p>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
          <h3 className="text-gray-900 mb-2 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#00BFA6]" />
            Why Book a Consultation?
          </h3>
          <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
            <div className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-[#00BFA6]" />
              <span>Report clarification</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-[#00BFA6]" />
              <span>Abnormal values explained</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-[#00BFA6]" />
              <span>Next steps guidance</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-[#00BFA6]" />
              <span>Health queries answered</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="px-6 mb-4">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-600">Filter by:</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button
            variant={selectedFilter === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedFilter('all')}
            className={`rounded-full text-xs whitespace-nowrap ${
              selectedFilter === 'all' ? 'bg-[#2F80ED] hover:bg-[#2F80ED]/90' : ''
            }`}
          >
            All Doctors
          </Button>
          <Button
            variant={selectedFilter === 'available-today' ? 'default' : 'outline'}
            onClick={() => setSelectedFilter('available-today')}
            className={`rounded-full text-xs whitespace-nowrap ${
              selectedFilter === 'available-today' ? 'bg-[#2F80ED] hover:bg-[#2F80ED]/90' : ''
            }`}
          >
            Available Today
          </Button>
          <Button
            variant={selectedFilter === 'high-rated' ? 'default' : 'outline'}
            onClick={() => setSelectedFilter('high-rated')}
            className={`rounded-full text-xs whitespace-nowrap ${
              selectedFilter === 'high-rated' ? 'bg-[#2F80ED] hover:bg-[#2F80ED]/90' : ''
            }`}
          >
            High Rated (4.8+)
          </Button>
          <Button
            variant={selectedFilter === 'experienced' ? 'default' : 'outline'}
            onClick={() => setSelectedFilter('experienced')}
            className={`rounded-full text-xs whitespace-nowrap ${
              selectedFilter === 'experienced' ? 'bg-[#2F80ED] hover:bg-[#2F80ED]/90' : ''
            }`}
          >
            Most Experienced
          </Button>
        </div>
      </div>

      {/* Pathologists List */}
      <div className="px-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-gray-900">Available Pathologists</h2>
          <span className="text-sm text-gray-500">{filteredPathologists.length} doctors</span>
        </div>
        
        {filteredPathologists.map((pathologist) => (
          <Card key={pathologist.id} className="p-5 border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#2F80ED] to-[#00BFA6] rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
                {pathologist.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-gray-900 mb-1">{pathologist.name}</h3>
                <p className="text-sm text-gray-600 mb-2 truncate">{pathologist.qualification}</p>
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">{pathologist.rating}</span>
                    <span className="text-xs text-gray-400">({pathologist.reviews})</span>
                  </div>
                  <span className="text-sm text-gray-600">{pathologist.experience} years</span>
                  <Badge variant="secondary" className="text-xs">
                    {pathologist.totalConsultations}+ consults
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-1">
                  {pathologist.languages.slice(0, 2).map((lang) => (
                    <Badge key={lang} variant="outline" className="text-xs">
                      {lang}
                    </Badge>
                  ))}
                  {pathologist.languages.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{pathologist.languages.length - 2}
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-3 mb-4">
              <p className="text-sm text-gray-700 mb-2">
                <span className="font-medium">Specialization:</span> {pathologist.specialization}
              </p>
              <p className="text-sm text-gray-600 line-clamp-2">{pathologist.about}</p>
            </div>

            <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-200">
              <div>
                <p className="text-sm text-gray-600">Consultation Fee</p>
                <p className="text-xl text-[#00BFA6]">₹{pathologist.consultationFee}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Next Available</p>
                <p className="text-sm font-medium text-gray-900">{pathologist.nextAvailable}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-3 text-sm">
              {pathologist.videoConsultation && (
                <div className="flex items-center gap-1 text-[#2F80ED]">
                  <Video className="w-4 h-4" />
                  <span>Video Call</span>
                </div>
              )}
              <div className="flex items-center gap-1 text-[#00BFA6]">
                <Phone className="w-4 h-4" />
                <span>Audio Call</span>
              </div>
              <div className="flex items-center gap-1 text-purple-600">
                <MessageCircle className="w-4 h-4" />
                <span>Chat</span>
              </div>
            </div>

            <Button
              onClick={() => handleSelectPathologist(pathologist)}
              className="w-full bg-[#2F80ED] hover:bg-[#2F80ED]/90 rounded-xl"
            >
              Book Consultation
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </Card>
        ))}
      </div>

      {/* Why Consult Section */}
      <div className="px-6 mt-6 mb-6">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-5">
          <h3 className="text-gray-900 mb-3 flex items-center gap-2">
            <Info className="w-5 h-5 text-purple-600" />
            Common Reasons for Consultation
          </h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <TrendingUp className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
              <span>Understanding abnormal values in your blood tests</span>
            </div>
            <div className="flex items-start gap-2">
              <TrendingUp className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
              <span>Getting clarity on complex medical terminology</span>
            </div>
            <div className="flex items-start gap-2">
              <TrendingUp className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
              <span>Discussing recommended lifestyle changes or follow-up tests</span>
            </div>
            <div className="flex items-start gap-2">
              <TrendingUp className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
              <span>Second opinion on your diagnostic reports</span>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Dialog */}
      <Dialog open={showBookingDialog} onOpenChange={setShowBookingDialog}>
        <DialogContent className="max-w-md mx-auto max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Book Consultation</DialogTitle>
            <DialogDescription>
              Book a consultation with a certified pathologist to get expert opinion on your reports
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Pathologist Info */}
            {selectedPathologist && (
              <div className="flex gap-3 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100">
                <div className="w-12 h-12 bg-gradient-to-br from-[#2F80ED] to-[#00BFA6] rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  {selectedPathologist.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-gray-900">{selectedPathologist.name}</h3>
                  <p className="text-sm text-gray-600 truncate">{selectedPathologist.specialization}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs">{selectedPathologist.rating}</span>
                    </div>
                    <span className="text-xs text-gray-500">• {selectedPathologist.experience} years exp</span>
                  </div>
                </div>
              </div>
            )}

            {/* Consultation Type */}
            <div>
              <Label className="mb-3 block">Consultation Type</Label>
              <Tabs value={consultationType} onValueChange={(value) => setConsultationType(value as ConsultationType)}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="report-explanation" className="text-xs">
                    Report Help
                  </TabsTrigger>
                  <TabsTrigger value="general-query" className="text-xs">
                    Health Query
                  </TabsTrigger>
                  <TabsTrigger value="follow-up" className="text-xs">
                    Follow-up
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="report-explanation" className="mt-4">
                  <div className="bg-blue-50 rounded-lg p-3 mb-3">
                    <p className="text-xs text-gray-600">
                      Get detailed explanation of your test results, abnormal values, and their health implications
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="general-query" className="mt-4">
                  <div className="bg-green-50 rounded-lg p-3 mb-3">
                    <p className="text-xs text-gray-600">
                      Ask general health questions, discuss symptoms, or get advice on preventive tests
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="follow-up" className="mt-4">
                  <div className="bg-purple-50 rounded-lg p-3 mb-3">
                    <p className="text-xs text-gray-600">
                      Follow-up consultation for previously discussed reports or ongoing health concerns
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Select Report (conditional) */}
            {consultationType === 'report-explanation' && (
              <div>
                <Label className="mb-3 block">Select Report to Discuss</Label>
                <div className="space-y-2">
                  {mockReports.map((report) => (
                    <button
                      key={report.id}
                      onClick={() => setSelectedReport(report)}
                      className={`w-full p-3 rounded-xl border-2 transition-all text-left ${
                        selectedReport?.id === report.id
                          ? 'border-[#2F80ED] bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-gray-400 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{report.name}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <p className="text-xs text-gray-500">{report.date}</p>
                            {report.abnormalValues > 0 && (
                              <Badge variant="destructive" className="text-xs h-4 px-1">
                                {report.abnormalValues} abnormal
                              </Badge>
                            )}
                          </div>
                        </div>
                        {selectedReport?.id === report.id && (
                          <CheckCircle2 className="w-5 h-5 text-[#2F80ED] flex-shrink-0" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Additional Notes */}
            <div>
              <Label className="mb-3 block">Additional Notes (Optional)</Label>
              <Textarea
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                placeholder="Describe your concerns or specific questions you want to discuss..."
                className="min-h-[80px] rounded-xl"
              />
              <p className="text-xs text-gray-500 mt-1">
                Help the doctor prepare better for your consultation
              </p>
            </div>

            {/* Select Date */}
            <div>
              <Label className="mb-3 block flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Select Date
              </Label>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {nextWeekDates.map((d) => (
                  <button
                    key={d.full}
                    onClick={() => setSelectedDate(d.full)}
                    className={`flex-shrink-0 w-20 p-3 rounded-xl border-2 transition-all ${
                      selectedDate === d.full
                        ? 'border-[#2F80ED] bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <p className="text-xs text-gray-500 text-center mb-1">{d.day}</p>
                    <p className="text-sm font-medium text-gray-900 text-center">{d.date}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Select Time Slot */}
            <div>
              <Label className="mb-3 block flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Select Time Slot
              </Label>
              <div className="grid grid-cols-3 gap-2">
                {consultationSlots.map((slot) => (
                  <button
                    key={slot.time}
                    onClick={() => slot.available && setSelectedSlot(slot.time)}
                    disabled={!slot.available}
                    className={`p-3 rounded-xl border-2 transition-all text-sm ${
                      selectedSlot === slot.time
                        ? 'border-[#2F80ED] bg-blue-50 text-gray-900'
                        : slot.available
                        ? 'border-gray-200 hover:border-gray-300 text-gray-900'
                        : 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {slot.time}
                    {!slot.available && <div className="text-xs mt-1">Booked</div>}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            {selectedSlot && (consultationType !== 'report-explanation' || selectedReport) && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00BFA6]" />
                  Booking Summary
                </h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <p>Type: {consultationType.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}</p>
                  {selectedReport && <p>Report: {selectedReport.name}</p>}
                  <p>Date: {selectedDate}</p>
                  <p>Time: {selectedSlot}</p>
                  <div className="border-t border-green-200 mt-2 pt-2">
                    <p className="text-[#00BFA6] font-medium">
                      Consultation Fee: ₹{selectedPathologist?.consultationFee}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowBookingDialog(false)}
                className="flex-1 rounded-xl"
              >
                Cancel
              </Button>
              <Button
                onClick={handleConfirmBooking}
                className="flex-1 bg-[#2F80ED] hover:bg-[#2F80ED]/90 rounded-xl"
                disabled={!selectedSlot || (consultationType === 'report-explanation' && !selectedReport)}
              >
                Proceed to Pay
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}