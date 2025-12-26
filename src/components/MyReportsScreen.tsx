import { ChevronLeft, Download, Share2, Eye, Calendar, FileText, TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { useState } from 'react';

interface MyReportsScreenProps {
  onBack: () => void;
}

export default function MyReportsScreen({ onBack }: MyReportsScreenProps) {
  const [downloading, setDownloading] = useState<number | null>(null);

  const reports = [
    {
      id: 1,
      name: 'Complete Blood Count (CBC)',
      date: 'Dec 15, 2024',
      lab: 'HealthFirst Diagnostics',
      status: 'Normal',
      icon: Activity,
      color: '#10B981',
      bgColor: 'bg-green-50',
      trend: 'stable',
    },
    {
      id: 2,
      name: 'Lipid Profile',
      date: 'Dec 10, 2024',
      lab: 'MedPath Labs',
      status: 'Attention',
      icon: TrendingUp,
      color: '#F59E0B',
      bgColor: 'bg-orange-50',
      trend: 'improving',
    },
    {
      id: 3,
      name: 'Thyroid Function Test (T3, T4, TSH)',
      date: 'Nov 28, 2024',
      lab: 'CarePoint Diagnostics',
      status: 'Normal',
      icon: Activity,
      color: '#10B981',
      bgColor: 'bg-green-50',
      trend: 'stable',
    },
    {
      id: 4,
      name: 'Vitamin D Test',
      date: 'Nov 20, 2024',
      lab: 'HealthFirst Diagnostics',
      status: 'Low',
      icon: TrendingDown,
      color: '#EF4444',
      bgColor: 'bg-red-50',
      trend: 'declining',
    },
    {
      id: 5,
      name: 'HbA1c (Diabetes)',
      date: 'Nov 5, 2024',
      lab: 'MedPath Labs',
      status: 'Normal',
      icon: Activity,
      color: '#10B981',
      bgColor: 'bg-green-50',
      trend: 'stable',
    },
    {
      id: 6,
      name: 'Liver Function Test (LFT)',
      date: 'Oct 22, 2024',
      lab: 'CarePoint Diagnostics',
      status: 'Normal',
      icon: Activity,
      color: '#10B981',
      bgColor: 'bg-green-50',
      trend: 'stable',
    },
    {
      id: 7,
      name: 'Kidney Function Test (KFT)',
      date: 'Oct 10, 2024',
      lab: 'HealthFirst Diagnostics',
      status: 'Normal',
      icon: Activity,
      color: '#10B981',
      bgColor: 'bg-green-50',
      trend: 'stable',
    },
    {
      id: 8,
      name: 'Complete Blood Count (CBC)',
      date: 'Sep 25, 2024',
      lab: 'MedPath Labs',
      status: 'Normal',
      icon: Activity,
      color: '#10B981',
      bgColor: 'bg-green-50',
      trend: 'stable',
    },
  ];

  const handleDownload = async (reportId: number, reportName: string) => {
    setDownloading(reportId);
    // Simulate download
    setTimeout(() => {
      alert(`Downloading ${reportName}...`);
      setDownloading(null);
    }, 1500);
  };

  const handleShare = (reportName: string) => {
    // Simulate share
    if (navigator.share) {
      navigator.share({
        title: reportName,
        text: `Check out my ${reportName} from Pranavita`,
      }).catch(() => {
        alert('Share feature is not supported on this device');
      });
    } else {
      alert(`Sharing ${reportName}...`);
    }
  };

  const handleView = (reportName: string) => {
    alert(`Opening detailed view for ${reportName}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2F80ED] to-[#00BFA6] px-6 pt-6 pb-8 sticky top-0 z-10 shadow-lg">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm hover:bg-white/30 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white text-2xl mb-1">My Reports</h1>
            <p className="text-white/90 text-sm">{reports.length} reports available</p>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-white text-xl mb-1">8</div>
            <div className="text-white/80 text-xs">Total Reports</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-white text-xl mb-1">6</div>
            <div className="text-white/80 text-xs">Normal</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-white text-xl mb-1">2</div>
            <div className="text-white/80 text-xs">Need Attention</div>
          </div>
        </div>
      </div>

      {/* Reports List */}
      <div className="px-6 mt-6 space-y-4">
        {reports.map((report, index) => {
          const IconComponent = report.icon;
          const isDownloading = downloading === report.id;

          return (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`${report.bgColor} border-2 rounded-2xl overflow-hidden`}
              style={{ borderColor: `${report.color}20` }}
            >
              {/* Report Header */}
              <div className="bg-white p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${report.color}20` }}
                  >
                    <IconComponent className="w-6 h-6" style={{ color: report.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-gray-900 mb-1">{report.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                      <Calendar className="w-4 h-4" />
                      <span>{report.date}</span>
                    </div>
                    <p className="text-xs text-gray-500">{report.lab}</p>
                  </div>
                  <Badge
                    className="flex-shrink-0 border-0"
                    style={{
                      backgroundColor: `${report.color}20`,
                      color: report.color,
                    }}
                  >
                    {report.status}
                  </Badge>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 rounded-xl text-xs h-9"
                    onClick={() => handleView(report.name)}
                  >
                    <Eye className="w-4 h-4 mr-1.5" />
                    View
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 rounded-xl text-xs h-9"
                    onClick={() => handleDownload(report.id, report.name)}
                    disabled={isDownloading}
                  >
                    <Download className="w-4 h-4 mr-1.5" />
                    {isDownloading ? 'Downloading...' : 'Download'}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 rounded-xl text-xs h-9"
                    onClick={() => handleShare(report.name)}
                  >
                    <Share2 className="w-4 h-4 mr-1.5" />
                    Share
                  </Button>
                </div>
              </div>

              {/* Report Footer */}
              <div className={`${report.bgColor} px-4 py-2 border-t border-gray-200`}>
                <p className="text-xs text-gray-600 flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5" />
                  PDF • 2.4 MB • Last accessed 2 days ago
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer CTA */}
      <div className="px-6 mt-6 pb-4">
        <div className="bg-gradient-to-r from-[#2F80ED]/10 to-[#00BFA6]/10 rounded-2xl p-5 border border-[#2F80ED]/20">
          <div className="text-center">
            <p className="text-sm text-gray-600">
              📊 All your diagnostic reports in one place
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Powered by Pranavita AI • Secure & Encrypted
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}