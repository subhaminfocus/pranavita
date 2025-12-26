import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ChevronRight,
  Clock,
  Sparkles,
  Upload,
  FileText,
  Download,
  Share2,
  Eye,
  Calendar,
  TrendingUp,
  TrendingDown,
  Activity,
  AlertCircle,
  ChevronDown,
} from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface HealthScoreScreenProps {
  onNavigate: (screen: string) => void;
}

const comingSoonFeatures = [
  {
    id: 1,
    icon: '📊',
    title: 'AI-Based SuperScore',
    description: 'Get your health CIBIL score (0-900) based on your reports',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    id: 2,
    icon: '🏆',
    title: 'SuperScore Leaderboard',
    description: 'Compete with friends and family for better health',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    icon: '🎯',
    title: 'Personalized Health Goals',
    description: 'AI-powered recommendations based on your SuperScore',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 4,
    icon: '🔔',
    title: 'Smart Health Reminders',
    description: 'Never miss a test with intelligent scheduling',
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 5,
    icon: '💊',
    title: 'Medicine Tracker',
    description: 'Track medications and their impact on your score',
    color: 'from-green-500 to-emerald-500',
  },
];

const myReports = [
  {
    id: 1,
    name: 'Complete Blood Count',
    date: '2024-12-15',
    lab: 'City Diagnostics',
    status: 'Normal',
    parameters: 8,
    icon: '🩸',
  },
  {
    id: 2,
    name: 'Lipid Profile',
    date: '2024-12-10',
    lab: 'HealthFirst Lab',
    status: 'Needs Attention',
    parameters: 6,
    icon: '💧',
  },
  {
    id: 3,
    name: 'Thyroid Function',
    date: '2024-11-28',
    lab: 'Metropolis',
    status: 'Normal',
    parameters: 4,
    icon: '🔬',
  },
  {
    id: 4,
    name: 'Vitamin D Test',
    date: '2024-11-15',
    lab: 'PathLab',
    status: 'Low',
    parameters: 1,
    icon: '☀️',
  },
];

const healthPatterns = [
  {
    id: 1,
    type: 'improving',
    title: 'Cholesterol (LDL)',
    description: 'Decreased by 12% in last 2 months',
    change: '-12%',
    value: '142 mg/dL',
    target: '< 130 mg/dL',
    icon: TrendingDown,
    color: '#10B981',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    graphData: [
      { month: 'Aug', value: 180 },
      { month: 'Sep', value: 165 },
      { month: 'Oct', value: 155 },
      { month: 'Nov', value: 148 },
      { month: 'Dec', value: 142 },
    ],
  },
  {
    id: 2,
    type: 'attention',
    title: 'Vitamin D',
    description: 'Consistently low in last 3 reports',
    change: 'Low',
    value: '18 ng/mL',
    target: '> 30 ng/mL',
    icon: AlertCircle,
    color: '#F59E0B',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    graphData: [
      { month: 'Aug', value: 22 },
      { month: 'Sep', value: 20 },
      { month: 'Oct', value: 19 },
      { month: 'Nov', value: 18 },
      { month: 'Dec', value: 18 },
    ],
  },
  {
    id: 3,
    type: 'stable',
    title: 'Blood Sugar (Fasting)',
    description: 'Maintained in healthy range',
    change: 'Stable',
    value: '92 mg/dL',
    target: '70-100 mg/dL',
    icon: Activity,
    color: '#3B82F6',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    graphData: [
      { month: 'Aug', value: 94 },
      { month: 'Sep', value: 91 },
      { month: 'Oct', value: 93 },
      { month: 'Nov', value: 90 },
      { month: 'Dec', value: 92 },
    ],
  },
  {
    id: 4,
    type: 'improving',
    title: 'Hemoglobin',
    description: 'Increased by 14% in 3 months',
    change: '+14%',
    value: '12.8 g/dL',
    target: '> 12 g/dL',
    icon: TrendingUp,
    color: '#10B981',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    graphData: [
      { month: 'Aug', value: 11.2 },
      { month: 'Sep', value: 11.5 },
      { month: 'Oct', value: 12.0 },
      { month: 'Nov', value: 12.5 },
      { month: 'Dec', value: 12.8 },
    ],
  },
];

export default function HealthScoreScreen({ onNavigate }: HealthScoreScreenProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [expandedPattern, setExpandedPattern] = useState<number | null>(null);

  const handleFileUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);
    
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsUploading(false), 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Normal':
        return 'bg-green-100 text-green-700';
      case 'Needs Attention':
        return 'bg-orange-100 text-orange-700';
      case 'Low':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen pb-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2F80ED] to-[#00BFA6] px-6 pt-6 pb-12 rounded-b-[3rem]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-white text-2xl mb-1 flex items-center gap-2">
              Your SuperScore
              <span className="text-2xl">✨</span>
            </h1>
            <p className="text-white/90 text-sm">CIBIL for Your Health - Coming Soon!</p>
          </div>
          <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/30 transition-colors">
            <span className="text-white text-xl">ℹ️</span>
          </button>
        </div>
      </div>

      <div className="px-6 -mt-8">
        {/* My Reports Section */}
        <div className="bg-white rounded-2xl p-5 mb-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#2F80ED] to-[#00BFA6] rounded-2xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-gray-900">My Reports</h3>
                <p className="text-sm text-gray-600">{myReports.length} reports uploaded</p>
              </div>
            </div>
            <Button
              onClick={handleFileUpload}
              size="sm"
              className="bg-gradient-to-r from-[#2F80ED] to-[#00BFA6] rounded-xl"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload
            </Button>
          </div>

          {/* Upload Progress */}
          {isUploading && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-4 p-3 bg-blue-50 rounded-xl"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-700">Uploading report...</span>
                <span className="text-sm text-[#2F80ED]">{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="h-2" />
            </motion.div>
          )}

          {/* Reports List */}
          <div className="space-y-3">
            {myReports.slice(0, 3).map((report) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                onClick={() => onNavigate('reportupload')}
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-sm">
                  {report.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-gray-900 mb-0.5">{report.name}</div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Calendar className="w-3 h-3" />
                    <span>{report.date}</span>
                    <span>•</span>
                    <span>{report.lab}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Badge className={`text-xs ${getStatusColor(report.status)}`}>
                    {report.status}
                  </Badge>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          <Button
            onClick={() => onNavigate('myreports')}
            variant="outline"
            className="w-full mt-4 rounded-xl h-11 border-2 border-[#2F80ED]/20 text-[#2F80ED] hover:bg-[#2F80ED]/5"
          >
            View All Reports ({myReports.length})
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Health Patterns */}
        <div className="bg-white rounded-2xl p-5 mb-6 border border-gray-100">
          <h3 className="text-gray-900 mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#2F80ED]" />
            AI Pattern Detection
          </h3>

          <div className="space-y-4">
            {healthPatterns.map((pattern) => {
              const IconComponent = pattern.icon;
              const isExpanded = expandedPattern === pattern.id;
              
              return (
                <motion.div
                  key={pattern.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: pattern.id * 0.1 }}
                  className={`${pattern.bgColor} border ${pattern.borderColor} rounded-2xl overflow-hidden cursor-pointer`}
                  onClick={() => setExpandedPattern(isExpanded ? null : pattern.id)}
                >
                  {/* Card Header */}
                  <div className="p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                        <IconComponent className="w-6 h-6" style={{ color: pattern.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-gray-900 mb-1">{pattern.title}</div>
                        <div className="text-xs text-gray-600">{pattern.description}</div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <Badge 
                          className="text-xs border-0 flex-shrink-0"
                          style={{ 
                            backgroundColor: `${pattern.color}20`,
                            color: pattern.color 
                          }}
                        >
                          {pattern.change}
                        </Badge>
                        <ChevronDown 
                          className={`w-4 h-4 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </div>
                    </div>

                    {/* Mini Sparkline */}
                    <div className="h-12 -mx-2">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={pattern.graphData}>
                          <defs>
                            <linearGradient id={`gradient-${pattern.id}`} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={pattern.color} stopOpacity={0.3}/>
                              <stop offset="95%" stopColor={pattern.color} stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <Area 
                            type="monotone" 
                            dataKey="value" 
                            stroke={pattern.color} 
                            strokeWidth={2}
                            fill={`url(#gradient-${pattern.id})`}
                            animationDuration={1000}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-gray-200 bg-white/50 p-4"
                    >
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Current Value</p>
                          <p className="text-sm text-gray-900">{pattern.value}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Target Range</p>
                          <p className="text-sm text-gray-900">{pattern.target}</p>
                        </div>
                      </div>

                      {/* Full Trend Chart */}
                      <div className="h-32 -mx-2 mb-3">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={pattern.graphData}>
                            <Line 
                              type="monotone" 
                              dataKey="value" 
                              stroke={pattern.color} 
                              strokeWidth={3}
                              dot={{ fill: pattern.color, r: 4 }}
                              animationDuration={1000}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>

                      {/* Month Labels */}
                      <div className="flex justify-between text-xs text-gray-500 px-2">
                        {pattern.graphData.map((data, idx) => (
                          <span key={idx}>{data.month}</span>
                        ))}
                      </div>

                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="w-full mt-3 rounded-xl text-xs"
                        style={{ borderColor: pattern.color, color: pattern.color }}
                      >
                        View Detailed Report
                      </Button>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-center text-xs text-gray-500">
              🤖 AI analyzes your reports to detect health patterns • Tap to expand
            </p>
          </div>
        </div>

        {/* Coming Soon Features */}
        <div className="bg-white rounded-2xl p-5 mb-6 border border-gray-100">
          <h3 className="text-gray-900 mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#2F80ED]\" />
            Coming Soon Features
          </h3>

          <div className="space-y-4">
            {comingSoonFeatures.map((feature) => (
              <div key={feature.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-xl flex-shrink-0`}
                >
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <div className="text-sm text-gray-900 mb-0.5">{feature.title}</div>
                  <div className="text-xs text-gray-600">{feature.description}</div>
                </div>
                <Badge variant="secondary" className="bg-[#2F80ED]/10 text-[#2F80ED] flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Soon
                </Badge>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-center text-xs text-gray-500">
              🚀 Stay tuned for exciting new features!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}