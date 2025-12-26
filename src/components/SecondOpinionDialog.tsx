import { useState } from 'react';
import { X, Upload, FileText, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';

interface SecondOpinionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  reportName?: string;
}

const specialties = [
  { id: 1, name: 'Pathology', fee: 500, turnaround: '24 hrs' },
  { id: 2, name: 'Radiology', fee: 800, turnaround: '48 hrs' },
  { id: 3, name: 'Cardiology', fee: 1200, turnaround: '24 hrs' },
  { id: 4, name: 'Endocrinology', fee: 1000, turnaround: '48 hrs' },
  { id: 5, name: 'Gastroenterology', fee: 1000, turnaround: '48 hrs' },
];

const featuredDoctors = [
  {
    id: 1,
    name: 'Dr. Anjali Mehta',
    specialty: 'Pathology',
    experience: '15 years',
    rating: 4.9,
    reviews: 234,
  },
  {
    id: 2,
    name: 'Dr. Rajesh Kumar',
    specialty: 'Radiology',
    experience: '20 years',
    rating: 4.8,
    reviews: 456,
  },
];

export default function SecondOpinionDialog({
  isOpen,
  onClose,
  reportName = 'Recent Report',
}: SecondOpinionDialogProps) {
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [step, setStep] = useState<'upload' | 'select' | 'confirm'>('upload');

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
      setStep('select');
    }
  };

  const handleSubmit = () => {
    setStep('confirm');
    setTimeout(() => {
      onClose();
      alert('Second opinion request submitted! You will be notified when the doctor reviews your report.');
      // Reset state
      setStep('upload');
      setUploadedFile(null);
      setSelectedSpecialty('');
    }, 2000);
  };

  const selectedSpecialtyData = specialties.find((s) => s.name === selectedSpecialty);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-[#2F80ED] to-[#00BFA6] px-6 py-4 rounded-t-3xl flex items-center justify-between">
          <div>
            <h2 className="text-white">Get Second Opinion</h2>
            <p className="text-white/90 text-sm">Expert review of your report</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="p-6">
          {step === 'upload' && (
            <div className="space-y-4">
              <div className="text-center">
                <div className="w-20 h-20 bg-[#2F80ED]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Upload className="w-10 h-10 text-[#2F80ED]" />
                </div>
                <h3 className="text-gray-900 mb-2">Upload Your Report</h3>
                <p className="text-sm text-gray-600">
                  Upload your test report in PDF format for expert review
                </p>
              </div>

              <label className="block">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-[#2F80ED] hover:bg-[#2F80ED]/5 cursor-pointer transition-colors">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Click to browse or drag & drop your PDF
                  </p>
                </div>
              </label>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <p className="text-sm text-gray-700">
                  💡 <strong>Tip:</strong> Make sure your report is clear and all pages are included
                  for accurate review.
                </p>
              </div>
            </div>
          )}

          {step === 'select' && (
            <div className="space-y-4">
              {uploadedFile && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 truncate">{uploadedFile.name}</p>
                    <p className="text-xs text-gray-600">
                      {(uploadedFile.size / 1024).toFixed(0)} KB
                    </p>
                  </div>
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                </div>
              )}

              <div>
                <label className="text-sm text-gray-700 mb-2 block">Select Specialty</label>
                <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                  <SelectTrigger className="rounded-xl h-12">
                    <SelectValue placeholder="Choose specialty" />
                  </SelectTrigger>
                  <SelectContent>
                    {specialties.map((specialty) => (
                      <SelectItem key={specialty.id} value={specialty.name}>
                        <div className="flex items-center justify-between w-full">
                          <span>{specialty.name}</span>
                          <span className="text-xs text-gray-500 ml-4">₹{specialty.fee}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedSpecialtyData && (
                <div className="bg-white border border-gray-200 rounded-2xl p-4">
                  <h4 className="text-gray-900 mb-3">Consultation Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Specialty</span>
                      <span className="text-gray-900">{selectedSpecialtyData.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Consultation Fee</span>
                      <span className="text-[#00BFA6]">₹{selectedSpecialtyData.fee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Turnaround Time</span>
                      <span className="text-gray-900">{selectedSpecialtyData.turnaround}</span>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-gray-900 mb-3">Featured Doctors</h4>
                <div className="space-y-3">
                  {featuredDoctors
                    .filter((doc) => !selectedSpecialty || doc.specialty === selectedSpecialty)
                    .map((doctor) => (
                      <div
                        key={doctor.id}
                        className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl"
                      >
                        <div className="w-12 h-12 bg-gradient-to-br from-[#2F80ED] to-[#00BFA6] rounded-full flex items-center justify-center text-white text-xl">
                          👨‍⚕️
                        </div>
                        <div className="flex-1">
                          <h5 className="text-sm text-gray-900">{doctor.name}</h5>
                          <p className="text-xs text-gray-600">
                            {doctor.specialty} • {doctor.experience}
                          </p>
                          <div className="flex items-center gap-1 mt-1">
                            <span className="text-xs text-yellow-600">⭐ {doctor.rating}</span>
                            <span className="text-xs text-gray-500">({doctor.reviews})</span>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep('upload')}
                  className="flex-1 rounded-xl"
                >
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={!selectedSpecialty}
                  className="flex-1 bg-[#2F80ED] hover:bg-[#2F80ED]/90 rounded-xl"
                >
                  Submit Request
                </Button>
              </div>
            </div>
          )}

          {step === 'confirm' && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-[#00BFA6] rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-gray-900 mb-2">Request Submitted!</h3>
              <p className="text-sm text-gray-600 mb-4">
                A qualified {selectedSpecialty} specialist will review your report within{' '}
                {selectedSpecialtyData?.turnaround}
              </p>
              <Badge className="bg-[#2F80ED]">
                Request ID: #SO{Math.floor(Math.random() * 10000)}
              </Badge>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
