import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Upload,
  FileText,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  Activity,
  Calendar,
  Download,
  Share2,
  ArrowLeft,
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface ReportUploadScreenProps {
  onBack: () => void;
}

// Mock data for visualized reports
const bloodSugarData = [
  { date: 'Jan', value: 110, normal: 100 },
  { date: 'Feb', value: 105, normal: 100 },
  { date: 'Mar', value: 98, normal: 100 },
  { date: 'Apr', value: 95, normal: 100 },
  { date: 'May', value: 92, normal: 100 },
];

const lipidProfileData = [
  { name: 'Total Cholesterol', value: 180, ideal: 200, unit: 'mg/dL' },
  { name: 'LDL', value: 110, ideal: 100, unit: 'mg/dL' },
  { name: 'HDL', value: 55, ideal: 60, unit: 'mg/dL' },
  { name: 'Triglycerides', value: 140, ideal: 150, unit: 'mg/dL' },
];

const uploadedReports = [
  {
    id: 1,
    name: 'Complete Blood Count',
    date: '2024-12-15',
    status: 'Normal',
    parameters: 8,
  },
  {
    id: 2,
    name: 'Lipid Profile',
    date: '2024-12-10',
    status: 'Needs Attention',
    parameters: 6,
  },
  {
    id: 3,
    name: 'Thyroid Function',
    date: '2024-11-28',
    status: 'Normal',
    parameters: 4,
  },
];

export default function ReportUploadScreen({ onBack }: ReportUploadScreenProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedReport, setSelectedReport] = useState<number | null>(2);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      simulateUpload();
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      simulateUpload();
    }
  };

  const simulateUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsUploading(false);
            setUploadProgress(0);
            setSelectedReport(1);
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2F80ED] to-[#00BFA6] px-6 pt-6 pb-12 rounded-b-[3rem]">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <h1 className="text-white text-2xl">My Reports</h1>
            <p className="text-white/90 text-sm">Upload & Visualize Your Health Data</p>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-8">
        {/* Upload Section */}
        <div className="bg-white rounded-2xl p-5 mb-6 shadow-lg border border-gray-100">
          <h3 className="text-gray-900 mb-4 flex items-center gap-2">
            <Upload className="w-5 h-5 text-[#2F80ED]" />
            Upload New Report
          </h3>

          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
              isDragging
                ? 'border-[#2F80ED] bg-[#2F80ED]/5'
                : 'border-gray-300 hover:border-[#2F80ED]/50'
            }`}
          >
            {isUploading ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-4"
              >
                <div className="w-16 h-16 bg-[#2F80ED]/10 rounded-2xl flex items-center justify-center mx-auto">
                  <Upload className="w-8 h-8 text-[#2F80ED] animate-pulse" />
                </div>
                <div>
                  <div className="text-gray-900 mb-2">Uploading & Analyzing...</div>
                  <Progress value={uploadProgress} className="h-2" />
                  <div className="text-sm text-gray-600 mt-2">{uploadProgress}%</div>
                </div>
              </motion.div>
            ) : (
              <>
                <div className="w-16 h-16 bg-[#2F80ED]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-[#2F80ED]" />
                </div>
                <h4 className="text-gray-900 mb-2">Upload Your Diagnostic Report</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Drag & drop or click to upload PDF, JPG, or PNG
                </p>
                <label htmlFor="file-upload" className="inline-block">
                  <Button className="bg-[#2F80ED] hover:bg-[#2F80ED]/90 rounded-xl cursor-pointer">
                    <Upload className="w-4 h-4 mr-2" />
                    Choose File
                  </Button>
                </label>
                <input
                  id="file-upload"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <p className="text-xs text-gray-500 mt-3">
                  🔒 Your reports are encrypted and secure
                </p>
              </>
            )}
          </div>
        </div>

        {/* Uploaded Reports List */}
        <div className="bg-white rounded-2xl p-5 mb-6 border border-gray-100">
          <h3 className="text-gray-900 mb-4">Recent Reports</h3>
          <div className="space-y-3">
            {uploadedReports.map((report) => (
              <button
                key={report.id}
                onClick={() => setSelectedReport(report.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all ${
                  selectedReport === report.id
                    ? 'bg-[#2F80ED]/10 border-2 border-[#2F80ED]'
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-gray-200">
                  <FileText className="w-6 h-6 text-[#2F80ED]" />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-sm text-gray-900 mb-1">{report.name}</div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3 text-gray-500" />
                    <span className="text-xs text-gray-600">{report.date}</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-600">{report.parameters} parameters</span>
                  </div>
                </div>
                <Badge
                  className={
                    report.status === 'Normal'
                      ? 'bg-[#00BFA6]/10 text-[#00BFA6]'
                      : 'bg-orange-100 text-orange-600'
                  }
                >
                  {report.status}
                </Badge>
              </button>
            ))}
          </div>
        </div>

        {/* Visualization Section */}
        <AnimatePresence>
          {selectedReport === 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Trend Chart */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-gray-900 mb-1">Blood Sugar Trend</h3>
                    <p className="text-sm text-gray-600">Last 5 months</p>
                  </div>
                  <Badge className="bg-[#00BFA6]/10 text-[#00BFA6]">
                    <TrendingDown className="w-3 h-3 mr-1" />
                    Improving
                  </Badge>
                </div>

                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={bloodSugarData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #E5E7EB',
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#2F80ED"
                      strokeWidth={3}
                      dot={{ fill: '#2F80ED', r: 5 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="normal"
                      stroke="#00BFA6"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>

                <div className="flex items-center justify-center gap-4 mt-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-[#2F80ED] rounded-full"></div>
                    <span className="text-gray-600">Your Values</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-1 bg-[#00BFA6] rounded-full"></div>
                    <span className="text-gray-600">Normal Range</span>
                  </div>
                </div>
              </div>

              {/* Bar Chart */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-gray-900 mb-1">Lipid Profile Analysis</h3>
                    <p className="text-sm text-gray-600">Current vs Ideal Values</p>
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={lipidProfileData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" stroke="#9CA3AF" style={{ fontSize: '10px' }} />
                    <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #E5E7EB',
                      }}
                    />
                    <Legend />
                    <Bar dataKey="value" fill="#2F80ED" radius={[8, 8, 0, 0]} name="Your Value" />
                    <Bar dataKey="ideal" fill="#00BFA6" radius={[8, 8, 0, 0]} name="Ideal Value" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Key Insights */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100">
                <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#2F80ED]" />
                  Key Insights
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl">
                    <CheckCircle2 className="w-5 h-5 text-[#00BFA6] mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-sm text-gray-900 mb-1">Blood sugar improving</div>
                      <div className="text-xs text-gray-600">
                        Your levels have decreased by 15% in 5 months. Keep it up!
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-xl">
                    <TrendingUp className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-sm text-gray-900 mb-1">LDL slightly elevated</div>
                      <div className="text-xs text-gray-600">
                        Consider consulting a doctor for diet modifications
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-xl">
                    <Activity className="w-5 h-5 text-[#2F80ED] mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-sm text-gray-900 mb-1">HDL needs improvement</div>
                      <div className="text-xs text-gray-600">
                        Regular exercise can help increase HDL cholesterol
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 rounded-xl">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" className="flex-1 rounded-xl">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}