import { useState } from 'react';
import { ChevronLeft, Calendar as CalendarIcon, Clock, User, MapPin, Home } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';

interface BookingScreenProps {
  test: any;
  lab: any;
  onProceedToPayment: (data: any) => void;
  onBack: () => void;
}

const timeSlots = [
  '06:00 AM - 07:00 AM',
  '07:00 AM - 08:00 AM',
  '08:00 AM - 09:00 AM',
  '09:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '12:00 PM - 01:00 PM',
  '02:00 PM - 03:00 PM',
  '03:00 PM - 04:00 PM',
  '04:00 PM - 05:00 PM',
];

export default function BookingScreen({ test, lab, onProceedToPayment, onBack }: BookingScreenProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedSlot, setSelectedSlot] = useState('');
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');

  const handleProceed = () => {
    const bookingData = {
      test,
      lab,
      date,
      timeSlot: selectedSlot,
      patient: { name: patientName, age, gender, address, phone },
    };
    onProceedToPayment(bookingData);
  };

  const isFormValid =
    patientName && age && gender && address && phone && date && selectedSlot;

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2F80ED] to-[#00BFA6] px-6 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <h1 className="text-white">Book Test</h1>
            <p className="text-white/90 text-sm">{test.name}</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Lab Details */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="mb-1">{lab.name}</h3>
              <p className="text-sm text-gray-600">{lab.distance} away</p>
            </div>
            <div className="text-right">
              <div className="text-xl text-[#00BFA6]">₹{lab.price}</div>
              <div className="text-xs text-gray-500">{lab.tat} TAT</div>
            </div>
          </div>
          <div className="flex gap-2">
            {lab.accreditation.map((acc: string) => (
              <Badge key={acc} variant="secondary" className="text-xs">
                {acc}
              </Badge>
            ))}
          </div>
        </div>

        {/* Patient Information */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <h2 className="text-gray-900 mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-[#2F80ED]" />
            Patient Information
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-600 mb-2 block">Full Name</label>
              <Input
                placeholder="Enter patient name"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="rounded-xl h-12"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-gray-600 mb-2 block">Age</label>
                <Input
                  type="number"
                  placeholder="Age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="rounded-xl h-12"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-2 block">Gender</label>
                <Select value={gender} onValueChange={setGender}>
                  <SelectTrigger className="rounded-xl h-12">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-2 block">Phone Number</label>
              <Input
                type="tel"
                placeholder="Enter phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="rounded-xl h-12"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-2 block flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Address for Home Collection
              </label>
              <Input
                placeholder="Enter your address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="rounded-xl h-12"
              />
            </div>
          </div>
        </div>

        {/* Date & Time Selection */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <h2 className="text-gray-900 mb-4 flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-[#2F80ED]" />
            Select Date & Time
          </h2>

          <div className="mb-4">
            <label className="text-sm text-gray-600 mb-2 block">Date</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start rounded-xl h-12"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? date.toLocaleDateString() : 'Pick a date'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div>
            <label className="text-sm text-gray-600 mb-2 block flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Time Slot
            </label>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`p-3 rounded-xl border text-sm transition-all ${
                    selectedSlot === slot
                      ? 'border-[#2F80ED] bg-[#2F80ED]/10 text-[#2F80ED]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Collection Info */}
        <div className="bg-gradient-to-r from-[#2F80ED]/10 to-[#00BFA6]/10 rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <Home className="w-5 h-5 text-[#2F80ED] flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-gray-900 mb-1">Free Home Sample Collection</h3>
              <p className="text-sm text-gray-600">
                Our certified phlebotomist will visit your address at the selected time slot
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-20 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-600">Total Amount</span>
            <span className="text-2xl text-[#00BFA6]">₹{lab.price}</span>
          </div>
          <Button
            onClick={handleProceed}
            disabled={!isFormValid}
            className="w-full bg-[#2F80ED] hover:bg-[#2F80ED]/90 rounded-2xl h-14"
          >
            Proceed to Payment
          </Button>
        </div>
      </div>
    </div>
  );
}
