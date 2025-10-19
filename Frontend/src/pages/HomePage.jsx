import React, { useEffect, useState } from "react";
import { Activity, Upload, FileText, TrendingUp, Calendar, Bell, Settings, LogOut, X, Loader2, Zap } from "lucide-react";

// --- Mock Components for Routing ---

// 1. Upload Report Page Component
const UploadReportPage = ({ onGoBack }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.size > 5 * 1024 * 1024) { // 5MB limit mock
      setUploadMessage({ type: 'error', text: 'File size limit is 5MB for demonstration.' });
      setSelectedFile(null);
    } else {
      setSelectedFile(file);
      setUploadMessage(null);
    }
  };

  const handleUpload = () => {
    if (!selectedFile) {
      setUploadMessage({ type: 'error', text: 'Please select a file to upload.' });
      return;
    }

    setIsUploading(true);
    setUploadMessage({ type: 'info', text: `Uploading ${selectedFile.name}...` });

    // Mock API call delay
    setTimeout(() => {
      setIsUploading(false);
      setUploadMessage({ type: 'success', text: `${selectedFile.name} uploaded successfully! 🎉 AI analysis starting soon.` });
      setSelectedFile(null);
      // In a real app, you'd navigate away or clear state here
    }, 2500);
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-blue-400/20 rounded-xl p-8 max-w-3xl mx-auto shadow-2xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <Upload className="w-6 h-6 text-blue-400" />
          Upload New Medical Report
        </h2>
        <button onClick={onGoBack} className="p-2 text-gray-400 hover:text-white rounded-full transition hover:bg-slate-700">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="border-2 border-dashed border-blue-500/50 rounded-lg p-10 text-center mb-6 hover:border-blue-400 transition cursor-pointer">
        <input 
          type="file" 
          id="report-upload" 
          className="hidden" 
          accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" // Accept common report file types
          onChange={handleFileChange} 
          disabled={isUploading}
        />
        <label htmlFor="report-upload" className="block cursor-pointer">
          {selectedFile ? (
            <div className="text-white">
              <p className="font-semibold text-lg">{selectedFile.name}</p>
              <p className="text-sm text-gray-400">Ready to upload. Click "Process Report" below.</p>
            </div>
          ) : (
            <>
              <Upload className="w-10 h-10 text-blue-400 mx-auto mb-3" />
              <p className="text-white font-semibold">Drag & drop a file here, or <span className="text-blue-400">click to browse</span></p>
              <p className="text-sm text-gray-400 mt-1">PDF, DOCX, JPG/PNG (Max 5MB)</p>
            </>
          )}
        </label>
      </div>

      <button 
        onClick={handleUpload} 
        disabled={!selectedFile || isUploading}
        className={`w-full flex items-center justify-center gap-2 px-8 py-3 rounded-lg font-semibold transition transform shadow-lg 
          ${selectedFile && !isUploading 
            ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white hover:scale-[1.02] shadow-blue-500/50' 
            : 'bg-gray-600 text-gray-400 cursor-not-allowed'
          }`
        }
      >
        {isUploading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <Zap className="w-5 h-5" />
            Process Report
          </>
        )}
      </button>

      {uploadMessage && (
        <p className={`mt-4 p-3 rounded-lg text-center font-medium ${
          uploadMessage.type === 'error' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
          uploadMessage.type === 'success' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
          'bg-blue-500/20 text-blue-400 border border-blue-500/30'
        }`}>
          {uploadMessage.text}
        </p>
      )}
    </div>
  );
};


// 2. View Reports/Insights Page Component
const ViewReportsPage = ({ onGoBack }) => {
  // Mock data for reports and insights
  const mockReports = [
    { id: 1, name: "Blood Panel - Oct 2025", date: "2025-10-15", status: "Analyzed", type: "Lab Result" },
    { id: 2, name: "ECG Scan Report", date: "2025-09-28", status: "Pending", type: "Imaging" },
    { id: 3, name: "Annual Physical Summary", date: "2024-11-01", status: "Analyzed", type: "Doctor Note" },
  ];

  const mockInsight = {
    title: "AI-Assisted Insight: Elevated Cholesterol",
    summary: "Your recent **Blood Panel** report from 2025-10-15 shows an **LDL Cholesterol level of 165 mg/dL**, which is above the optimal range. This suggests a potential elevated risk.",
    recommendations: [
      "Consult with your primary care physician to discuss medication options.",
      "Incorporate more fiber-rich foods (oats, beans) into your diet.",
      "Aim for 30 minutes of moderate exercise five times a week.",
    ],
    risk_level: "Moderate",
  };

  const [selectedReport, setSelectedReport] = useState(mockReports[0]);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <FileText className="w-6 h-6 text-cyan-400" />
          Your Medical Reports & AI Insights
        </h2>
        <button onClick={onGoBack} className="flex items-center gap-2 bg-slate-700/50 hover:bg-slate-700 text-gray-300 px-4 py-2 rounded-lg transition border border-gray-500/30">
          <X className="w-4 h-4" />
          Close View
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Reports List (1/3 width) */}
        <div className="lg:col-span-1 bg-slate-800/50 backdrop-blur-sm border border-blue-400/20 rounded-xl p-6 h-full">
          <h3 className="text-xl font-semibold text-white mb-4 border-b border-blue-400/20 pb-2">Recent Reports</h3>
          <ul className="space-y-3">
            {mockReports.map((report) => (
              <li 
                key={report.id} 
                onClick={() => setSelectedReport(report)}
                className={`p-3 rounded-lg cursor-pointer transition flex justify-between items-center ${
                  selectedReport.id === report.id 
                    ? 'bg-blue-500/20 border border-blue-400 text-white' 
                    : 'hover:bg-slate-700/50 text-gray-300 border border-transparent'
                }`}
              >
                <div>
                  <p className="font-medium">{report.name}</p>
                  <p className="text-xs text-gray-400">{report.date} | {report.type}</p>
                </div>
                {report.status === 'Analyzed' && <Zap className="w-4 h-4 text-emerald-400" title="AI Analyzed" />}
              </li>
            ))}
          </ul>
        </div>

        {/* AI Insights & Report View (2/3 width) */}
        <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-sm border border-cyan-400/20 rounded-xl p-8 shadow-2xl">
          <h3 className="text-2xl font-bold mb-4 text-white">{selectedReport.name}</h3>
          
          {selectedReport.status === 'Analyzed' ? (
            <>
              {/* AI Insight Section */}
              <div className="mb-8 p-6 bg-gradient-to-r from-cyan-900/50 to-blue-900/50 border border-cyan-400/50 rounded-lg">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="w-6 h-6 text-emerald-400" />
                  <h4 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    {mockInsight.title}
                  </h4>
                  <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                      mockInsight.risk_level === 'Moderate' ? 'bg-orange-500/30 text-orange-400' : 'bg-green-500/30 text-green-400'
                  }`}>
                    Risk: {mockInsight.risk_level}
                  </span>
                </div>
                
                <p className="text-gray-300 mb-5 italic">{mockInsight.summary}</p>
                
                <h5 className="text-lg font-semibold text-cyan-400 mb-2">Key Recommendations:</h5>
                <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                  {mockInsight.recommendations.map((rec, index) => (
                    <li key={index}><span className="font-light">{rec}</span></li>
                  ))}
                </ul>
              </div>

              {/* Mock Report PDF/Image Preview */}
              <div className="mt-8">
                <h4 className="text-xl font-semibold text-white mb-3">Original Report Preview</h4>
                <div className="h-64 bg-slate-900/70 border border-gray-700 rounded-lg flex items-center justify-center text-gray-500">
                  [Mock PDF Viewer / Image of {selectedReport.type} for {selectedReport.date}]
                </div>
              </div>
            </>
          ) : (
            <div className="text-center p-12 bg-slate-900/50 rounded-lg">
              <Loader2 className="w-8 h-8 text-cyan-400 mx-auto mb-4 animate-spin" />
              <p className="text-lg text-gray-300">AI analysis for this report is **Pending**.</p>
              <p className="text-sm text-gray-400">Please check back in a few minutes.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


// 3. Main HomePage Component (Updated)
export default function HomePage() {
  // Use state to manage the current view (Home, Upload, ViewReports)
  const [currentView, setCurrentView] = useState("Home"); 
  const [message, setMessage] = useState("Checking token...");
  const [userName] = useState("Shazim");
  const [stats] = useState({
    reports: 12,
    appointments: 3,
    health_score: 82
  });

  useEffect(() => {
    setMessage("Welcome back to HealthMate 👋");
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("hm_token");
    setTimeout(() => {
      window.location.href = "/";
    }, 300);
  };
  
  // Conditional rendering for the main content area
  const renderMainContent = () => {
    switch (currentView) {
      case "UploadReport":
        return <UploadReportPage onGoBack={() => setCurrentView("Home")} />;
      case "ViewReports":
        return <ViewReportsPage onGoBack={() => setCurrentView("Home")} />;
      case "Home":
      default:
        // Original Home content from your prompt (Hero section and Stat Cards)
        return (
          <>
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                <div>
                  <h2 className="text-5xl font-bold text-white mb-4 leading-tight">
                    Your Health, <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Our Priority</span>
                  </h2>
                  <p className="text-gray-300 text-lg mb-8">
                    Seamlessly manage your medical records, track health metrics, and stay connected with your healthcare journey in one intelligent platform.
                  </p>
                  <div className="flex gap-4">
                    <button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105 shadow-lg shadow-blue-500/50">
                      Get Started
                    </button>
                    <button className="border border-blue-400/50 text-blue-400 hover:bg-blue-400/10 px-8 py-3 rounded-lg font-semibold transition">
                      Learn More
                    </button>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-3xl opacity-20"></div>
                  <div className="relative bg-slate-800/50 backdrop-blur-sm border border-blue-400/20 rounded-2xl p-8">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                        <Activity className="w-5 h-5 text-cyan-400" />
                        <span className="text-gray-300">Health Score: <span className="text-cyan-400 font-bold">{stats.health_score}%</span></span>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                        <FileText className="w-5 h-5 text-cyan-400" />
                        <span className="text-gray-300">Medical Records: <span className="text-cyan-400 font-bold">{stats.reports}</span></span>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                        <Calendar className="w-5 h-5 text-cyan-400" />
                        <span className="text-gray-300">Upcoming Appointments: <span className="text-cyan-400 font-bold">{stats.appointments}</span></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                <button 
                  onClick={() => setCurrentView("UploadReport")}
                  className="group relative bg-gradient-to-br from-slate-800 to-slate-900 border border-blue-400/30 hover:border-blue-400/60 rounded-xl p-8 transition transform hover:scale-105 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-10 transition"></div>
                  <div className="relative">
                    <div className="bg-blue-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <Upload className="w-6 h-6 text-blue-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">Upload Report</h3>
                    <p className="text-gray-400">Add new medical records and documents</p>
                  </div>
                </button>

                <button 
                  onClick={() => setCurrentView("ViewReports")}
                  className="group relative bg-gradient-to-br from-slate-800 to-slate-900 border border-cyan-400/30 hover:border-cyan-400/60 rounded-xl p-8 transition transform hover:scale-105 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-10 transition"></div>
                  <div className="relative">
                    <div className="bg-cyan-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <FileText className="w-6 h-6 text-cyan-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">View Reports</h3>
                    <p className="text-gray-400">Access all your medical history</p>
                  </div>
                </button>

                <button className="group relative bg-gradient-to-br from-slate-800 to-slate-900 border border-emerald-400/30 hover:border-emerald-400/60 rounded-xl p-8 transition transform hover:scale-105 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 opacity-0 group-hover:opacity-10 transition"></div>
                  <div className="relative">
                    <div className="bg-emerald-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <TrendingUp className="w-6 h-6 text-emerald-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">Health Insights</h3>
                    <p className="text-gray-400">Track your wellness progress</p>
                  </div>
                </button>
              </div>

              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                {[
                  { label: "Active Users", value: "50K+", icon: "👥" },
                  { label: "Records Secured", value: "2.5M+", icon: "🔒" },
                  { label: "Uptime", value: "99.9%", icon: "⚡" }
                ].map((stat, i) => (
                  <div key={i} className="bg-slate-800/50 backdrop-blur-sm border border-blue-400/20 rounded-xl p-6 text-center hover:border-blue-400/60 transition">
                    <p className="text-3xl mb-2">{stat.icon}</p>
                    <p className="text-2xl font-bold text-white mb-2">{stat.value}</p>
                    <p className="text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      
      {/* Navigation Bar (unchanged) */}
      <nav className="bg-slate-900/80 backdrop-blur-md border-b border-blue-500/20 px-8 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-400 to-cyan-400 p-2 rounded-lg">
            <Activity className="w-6 h-6 text-slate-900" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">HealthMate</h1>
        </div>

        <div className="flex items-center gap-6">
          <button className="p-2 hover:bg-blue-500/10 rounded-lg transition text-gray-300 hover:text-blue-400">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-blue-500/10 rounded-lg transition text-gray-300 hover:text-blue-400">
            <Settings className="w-5 h-5" />
          </button>
          <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 flex items-center justify-center text-sm font-bold text-slate-900">
            {userName.charAt(0)}
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 px-4 py-2 rounded-lg transition border border-red-500/30"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content Area: Renders based on currentView state */}
      <div className="px-8 py-16">
        {renderMainContent()}
      </div>

      
      {/* Footer (unchanged) */}
      <footer className="border-t border-blue-500/10 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-5 h-5 text-cyan-400" />
                <span className="font-bold text-white">HealthMate</span>
              </div>
              <p className="text-gray-400 text-sm">Your intelligent health companion</p>
            </div>
            <div>
              <p className="text-white font-semibold mb-4">Product</p>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-cyan-400 transition">Features</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition">Pricing</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition">Security</a></li>
              </ul>
            </div>
            <div>
              <p className="text-white font-semibold mb-4">Company</p>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-cyan-400 transition">About</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition">Blog</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <p className="text-white font-semibold mb-4">Legal</p>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-cyan-400 transition">Privacy</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition">Terms</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-500/10 pt-8 text-center text-gray-400 text-sm">
            <p>© {new Date().getFullYear()} HealthMate — Smart Health Partner 💙</p>
          </div>
        </div>
      </footer>
    </div>
  );
}