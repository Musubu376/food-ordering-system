import React, { useState } from 'react';
import { CheckCircle, XCircle, Eye, FileText, Calendar, User, Phone, Mail, DollarSign, Download, Filter, Search, TrendingUp, Clock, AlertCircle, MessageSquare, QrCode, Send, Award, BarChart3, History } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';

interface Application {
  id: string;
  businessName: string;
  ownerName: string;
  contact: string;
  email: string;
  cuisineType: string;
  submittedDate: string;
  status: 'Under Review' | 'Approved' | 'Rejected';
  vendorType: 'Regular' | 'Event-Only';
  rent: number;
  requirements: {
    name: string;
    submitted: boolean;
    verifiedBy?: string;
    verifiedDate?: string;
    expiryDate?: string;
  }[];
  menuItems: {
    name: string;
    price: number;
  }[];
  applicationScore?: number;
  timeline?: {
    action: string;
    date: string;
    by: string;
  }[];
  adminComments?: {
    comment: string;
    by: string;
    date: string;
  }[];
}

// Calculate application score based on completion and quality
const calculateApplicationScore = (app: Application): number => {
  const reqsScore = (app.requirements.filter(r => r.submitted).length / app.requirements.length) * 50;
  const menuScore = Math.min(app.menuItems.length * 5, 25);
  const speedScore = 25; // Based on submission speed (mock)
  return Math.round(reqsScore + menuScore + speedScore);
};

const applications: Application[] = [
  {
    id: 'APP-2026-001',
    businessName: 'Binhí Coffee',
    ownerName: 'Maria Santos',
    contact: '+63 917 123 4567',
    email: 'maria@binhicoffee.com',
    cuisineType: 'Coffee & Beverages',
    submittedDate: '2026-01-05',
    status: 'Under Review',
    vendorType: 'Regular',
    rent: 8000,
    requirements: [
      { name: 'Business Permit', submitted: true, expiryDate: '2027-01-05' },
      { name: "Mayor's Permit", submitted: true, expiryDate: '2027-01-05' },
      { name: 'Health Certificate', submitted: true, expiryDate: '2026-07-05' },
      { name: 'Fire Safety Certificate', submitted: false },
      { name: 'BIR Registration', submitted: true },
      { name: 'Food Handler\'s Certificate', submitted: true, expiryDate: '2026-06-05' },
      { name: 'Valid ID (Owner)', submitted: true },
      { name: 'Proof of Address', submitted: true },
    ],
    menuItems: [
      { name: 'Americano', price: 95 },
      { name: 'Spanish Latte', price: 115 },
      { name: 'Matcha Latte', price: 160 },
      { name: 'Churros w/ Nutella', price: 130 },
    ],
    timeline: [
      { action: 'Application Submitted', date: '2026-01-05 09:30 AM', by: 'Maria Santos' },
      { action: 'Documents Uploaded', date: '2026-01-05 10:15 AM', by: 'Maria Santos' },
      { action: 'Under Admin Review', date: '2026-01-06 08:00 AM', by: 'Admin' },
    ],
    adminComments: [
      { comment: 'Fire Safety Certificate is missing. Please follow up.', by: 'Admin Juan', date: '2026-01-06' },
    ]
  },
  {
    id: 'APP-2026-002',
    businessName: 'Hungarian Supreme',
    ownerName: 'Carlos Rivera',
    contact: '+63 918 234 5678',
    email: 'carlos@hungariansupreme.com',
    cuisineType: 'Hungarian & Sandwiches',
    submittedDate: '2026-01-06',
    status: 'Under Review',
    vendorType: 'Regular',
    rent: 8000,
    requirements: [
      { name: 'Business Permit', submitted: true, expiryDate: '2027-02-10' },
      { name: "Mayor's Permit", submitted: true, expiryDate: '2027-02-10' },
      { name: 'Health Certificate', submitted: true, expiryDate: '2026-08-15' },
      { name: 'Fire Safety Certificate', submitted: true, expiryDate: '2027-01-20' },
      { name: 'BIR Registration', submitted: false },
      { name: 'Food Handler\'s Certificate', submitted: true, expiryDate: '2026-07-30' },
      { name: 'Valid ID (Owner)', submitted: true },
      { name: 'Proof of Address', submitted: true },
    ],
    menuItems: [
      { name: 'New Yorker Blast', price: 120 },
      { name: 'Korean Bomb', price: 120 },
      { name: 'Crispy Enoki Fries', price: 99 },
    ],
    timeline: [
      { action: 'Application Submitted', date: '2026-01-06 02:00 PM', by: 'Carlos Rivera' },
      { action: 'Documents Uploaded', date: '2026-01-06 03:45 PM', by: 'Carlos Rivera' },
    ],
    adminComments: []
  },
  {
    id: 'APP-2026-003',
    businessName: 'Authentic Turkish Shawarma',
    ownerName: 'Ahmad Hassan',
    contact: '+63 919 345 6789',
    email: 'ahmad@turkishshawarma.com',
    cuisineType: 'Turkish & Middle Eastern',
    submittedDate: '2026-01-07',
    status: 'Under Review',
    vendorType: 'Regular',
    rent: 8000,
    requirements: [
      { name: 'Business Permit', submitted: true, expiryDate: '2027-03-15' },
      { name: "Mayor's Permit", submitted: true, expiryDate: '2027-03-15' },
      { name: 'Health Certificate', submitted: true, expiryDate: '2026-09-10' },
      { name: 'Fire Safety Certificate', submitted: true, expiryDate: '2027-02-20' },
      { name: 'BIR Registration', submitted: true },
      { name: 'Food Handler\'s Certificate', submitted: true, expiryDate: '2026-08-20' },
      { name: 'Valid ID (Owner)', submitted: true },
      { name: 'Proof of Address', submitted: true },
    ],
    menuItems: [
      { name: 'Beef Shawarma Plate', price: 220 },
      { name: 'Chicken Biryani', price: 220 },
      { name: 'Mixed Shawarma', price: 220 },
    ],
    timeline: [
      { action: 'Application Submitted', date: '2026-01-07 10:00 AM', by: 'Ahmad Hassan' },
      { action: 'Documents Uploaded', date: '2026-01-07 10:30 AM', by: 'Ahmad Hassan' },
      { action: 'Ready for Approval', date: '2026-01-07 11:00 AM', by: 'System' },
    ],
    adminComments: [
      { comment: 'All documents complete! Excellent application.', by: 'Admin Maria', date: '2026-01-07' },
    ]
  },
  {
    id: 'APP-2026-004',
    businessName: 'El Angelicious Authentic Ilocos Empanada',
    ownerName: 'Angel Reyes',
    contact: '+63 920 456 7890',
    email: 'angel@ilocosempanada.com',
    cuisineType: 'Filipino Street Food',
    submittedDate: '2026-01-08',
    status: 'Under Review',
    vendorType: 'Regular',
    rent: 8000,
    requirements: [
      { name: 'Business Permit', submitted: true, expiryDate: '2027-04-01' },
      { name: "Mayor's Permit", submitted: true, expiryDate: '2027-04-01' },
      { name: 'Health Certificate', submitted: true, expiryDate: '2026-10-05' },
      { name: 'Fire Safety Certificate', submitted: true, expiryDate: '2027-03-10' },
      { name: 'BIR Registration', submitted: true },
      { name: 'Food Handler\'s Certificate', submitted: true, expiryDate: '2026-09-15' },
      { name: 'Valid ID (Owner)', submitted: true },
      { name: 'Proof of Address', submitted: true },
    ],
    menuItems: [
      { name: 'Special Empanada', price: 90 },
      { name: 'Cheesy Special', price: 100 },
      { name: 'Supreme Overload', price: 180 },
    ],
    timeline: [
      { action: 'Application Submitted', date: '2026-01-08 03:15 PM', by: 'Angel Reyes' },
      { action: 'Documents Uploaded', date: '2026-01-08 04:00 PM', by: 'Angel Reyes' },
    ],
    adminComments: []
  },
  {
    id: 'APP-2026-005',
    businessName: 'K-POP Korean Street Food',
    ownerName: 'Kim Min-ji',
    contact: '+63 921 567 8901',
    email: 'minji@kpopstreetfood.com',
    cuisineType: 'Korean Street Food',
    submittedDate: '2026-01-09',
    status: 'Under Review',
    vendorType: 'Regular',
    rent: 8000,
    requirements: [
      { name: 'Business Permit', submitted: true, expiryDate: '2027-05-20' },
      { name: "Mayor's Permit", submitted: true, expiryDate: '2027-05-20' },
      { name: 'Health Certificate', submitted: true, expiryDate: '2026-11-10' },
      { name: 'Fire Safety Certificate', submitted: true, expiryDate: '2027-04-15' },
      { name: 'BIR Registration', submitted: true },
      { name: 'Food Handler\'s Certificate', submitted: true, expiryDate: '2026-10-20' },
      { name: 'Valid ID (Owner)', submitted: true },
      { name: 'Proof of Address', submitted: true },
    ],
    menuItems: [
      { name: 'Corndog', price: 100 },
      { name: 'Tteokbokki', price: 100 },
      { name: 'Kimbap', price: 120 },
    ],
    timeline: [
      { action: 'Application Submitted', date: '2026-01-09 11:00 AM', by: 'Kim Min-ji' },
      { action: 'Documents Uploaded', date: '2026-01-09 11:45 AM', by: 'Kim Min-ji' },
    ],
    adminComments: []
  },
];

// Add scores to applications
applications.forEach(app => {
  app.applicationScore = calculateApplicationScore(app);
});

export function VendorApplications() {
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [showTimelineModal, setShowTimelineModal] = useState(false);
  const [showCommentsModal, setShowCommentsModal] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');
  const [newComment, setNewComment] = useState('');
  const [filterType, setFilterType] = useState<'All' | 'Regular' | 'Event-Only'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'score' | 'completion'>('date');

  const handleReview = (application: Application) => {
    setSelectedApp(application);
    setShowReviewModal(true);
  };

  const handleApprove = () => {
    console.log('Approved:', selectedApp?.id);
    // Here you would generate QR code and send notification
    alert(`✅ Application ${selectedApp?.id} APPROVED!\n\nNext steps:\n- QR Code generated for vendor\n- Email notification sent to ${selectedApp?.email}\n- Vendor credentials created`);
    setShowReviewModal(false);
    setAdminNotes('');
  };

  const handleReject = () => {
    if (!adminNotes.trim()) {
      alert('Please provide a rejection reason.');
      return;
    }
    console.log('Rejected:', selectedApp?.id, 'Reason:', adminNotes);
    alert(`❌ Application ${selectedApp?.id} REJECTED\n\nReason: ${adminNotes}\n\nEmail notification sent to ${selectedApp?.email}`);
    setShowReviewModal(false);
    setAdminNotes('');
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    console.log('Adding comment:', newComment);
    alert(`💬 Comment added successfully!\n\n"${newComment}"\n\nEmail notification sent to vendor.`);
    setNewComment('');
    setShowCommentsModal(false);
  };

  const handleExportToPDF = () => {
    alert('📄 Exporting application to PDF...\n\nDownload will start shortly!');
  };

  const filteredApplications = applications
    .filter(app => {
      if (filterType !== 'All' && app.vendorType !== filterType) return false;
      if (searchQuery && !app.businessName.toLowerCase().includes(searchQuery.toLowerCase()) && 
          !app.ownerName.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'score') return (b.applicationScore || 0) - (a.applicationScore || 0);
      if (sortBy === 'completion') {
        const aComp = a.requirements.filter(r => r.submitted).length / a.requirements.length;
        const bComp = b.requirements.filter(r => r.submitted).length / b.requirements.length;
        return bComp - aComp;
      }
      return new Date(b.submittedDate).getTime() - new Date(a.submittedDate).getTime();
    });

  // Analytics calculations
  const totalApplications = applications.length;
  const avgScore = applications.reduce((sum, app) => sum + (app.applicationScore || 0), 0) / totalApplications;
  const avgCompletion = applications.reduce((sum, app) => {
    return sum + (app.requirements.filter(r => r.submitted).length / app.requirements.length) * 100;
  }, 0) / totalApplications;

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl">Vendor Applications</h1>
          <p className="text-sm text-gray-600 mt-1">Review and approve new vendor applications</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowAnalyticsModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <BarChart3 className="w-4 h-4" />
            Analytics
          </button>
          <Badge className="bg-yellow-500 text-white border-0 text-lg px-4 py-2">
            {applications.filter(a => a.status === 'Under Review').length} Pending
          </Badge>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by business or owner name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#28a745]"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#28a745] appearance-none bg-white"
            >
              <option value="All">All Types</option>
              <option value="Regular">Regular Only</option>
              <option value="Event-Only">Event-Only</option>
            </select>
          </div>

          <div className="relative">
            <TrendingUp className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#28a745] appearance-none bg-white"
            >
              <option value="date">Sort by Date</option>
              <option value="score">Sort by Score</option>
              <option value="completion">Sort by Completion</option>
            </select>
          </div>
        </div>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Total Applications</p>
              <p className="text-3xl mt-1">{totalApplications}</p>
            </div>
            <FileText className="w-12 h-12 opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Average Score</p>
              <p className="text-3xl mt-1">{avgScore.toFixed(0)}/100</p>
            </div>
            <Award className="w-12 h-12 opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Avg Completion</p>
              <p className="text-3xl mt-1">{avgCompletion.toFixed(0)}%</p>
            </div>
            <TrendingUp className="w-12 h-12 opacity-80" />
          </div>
        </div>
      </div>

      {/* Requirements Info Card */}
      <div className="bg-[#d4edda] border border-[#28a745] rounded-xl p-6">
        <h3 className="text-lg mb-3 text-[#1e7e34]">Required Documents for Approval</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-[#28a745] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm">Business Permit</p>
              <p className="text-xs text-gray-700">Valid business registration</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-[#28a745] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm">Mayor's Permit</p>
              <p className="text-xs text-gray-700">Current mayor's permit</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-[#28a745] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm">Health Certificate</p>
              <p className="text-xs text-gray-700">Food safety certification</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-[#28a745] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm">Fire Safety Certificate</p>
              <p className="text-xs text-gray-700">Fire safety compliance</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-[#28a745] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm">BIR Registration</p>
              <p className="text-xs text-gray-700">Tax identification number</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-[#28a745] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm">Food Handler's Certificate</p>
              <p className="text-xs text-gray-700">Valid food handling certification</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-[#28a745] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm">Valid ID (Owner)</p>
              <p className="text-xs text-gray-700">Government-issued ID</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-[#28a745] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm">Proof of Address</p>
              <p className="text-xs text-gray-700">Utility bill or lease agreement</p>
            </div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-[#28a745]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm">
                <span className="font-semibold">Regular Vendor Rent:</span> ₱8,000.00/month
              </p>
              <p className="text-xs text-gray-700 mt-1">
                Operating Hours: 3:00 PM - 12:00 AM daily | Payment due on the 1st of each month
              </p>
            </div>
            <div>
              <p className="text-sm">
                <span className="font-semibold">Event-Only Vendor Fee:</span> ₱2,500.00/event
              </p>
              <p className="text-xs text-gray-700 mt-1">
                Payment due before event start | Available for special events and promotions
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Applications Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredApplications.map((application) => {
          const submittedReqs = application.requirements.filter(r => r.submitted).length;
          const totalReqs = application.requirements.length;
          const completionRate = (submittedReqs / totalReqs) * 100;
          const expiringDocs = application.requirements.filter(r => {
            if (!r.expiryDate) return false;
            const daysUntilExpiry = Math.floor((new Date(r.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
            return daysUntilExpiry < 60 && daysUntilExpiry > 0;
          });

          return (
            <div key={application.id} className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg">{application.businessName}</h3>
                    {application.applicationScore && application.applicationScore >= 90 && (
                      <Award className="w-5 h-5 text-yellow-500" title="High Quality Application" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{application.id}</p>
                </div>
                <div className="flex flex-col gap-2 items-end">
                  <Badge className="bg-yellow-500 text-white border-0">
                    {application.status}
                  </Badge>
                  <Badge className={`${application.vendorType === 'Regular' ? 'bg-blue-500' : 'bg-purple-500'} text-white border-0`}>
                    {application.vendorType}
                  </Badge>
                  {application.applicationScore && (
                    <Badge className="bg-green-600 text-white border-0 flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      {application.applicationScore}/100
                    </Badge>
                  )}
                </div>
              </div>

              {expiringDocs.length > 0 && (
                <div className="mb-3 p-3 bg-yellow-50 border border-yellow-300 rounded-lg flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-yellow-800">
                      <strong>{expiringDocs.length} document(s) expiring soon:</strong> {expiringDocs.map(d => d.name).join(', ')}
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <User className="w-4 h-4 text-gray-600" />
                  <span>{application.ownerName}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-gray-600" />
                  <span>{application.contact}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-gray-600" />
                  <span>{application.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <FileText className="w-4 h-4 text-gray-600" />
                  <span>Cuisine: {application.cuisineType}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-600" />
                  <span>Submitted: {new Date(application.submittedDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="w-4 h-4 text-gray-600" />
                  <span>
                    {application.vendorType === 'Regular' 
                      ? `₱${application.rent.toLocaleString()}/month`
                      : `₱${application.rent.toLocaleString()}/event`}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span>Requirements Completion</span>
                  <span className={completionRate === 100 ? 'text-[#28a745]' : 'text-yellow-600'}>
                    {submittedReqs}/{totalReqs}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${completionRate === 100 ? 'bg-[#28a745]' : 'bg-yellow-500'}`}
                    style={{ width: `${completionRate}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleReview(application)}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-[#28a745] text-white rounded-lg hover:bg-[#1e7e34] transition-colors text-sm"
                >
                  <Eye className="w-4 h-4" />
                  Review
                </button>
                <button
                  onClick={() => {
                    setSelectedApp(application);
                    setShowTimelineModal(true);
                  }}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
                >
                  <History className="w-4 h-4" />
                  Timeline
                </button>
                <button
                  onClick={() => {
                    setSelectedApp(application);
                    setShowCommentsModal(true);
                  }}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors text-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  Comments
                  {application.adminComments && application.adminComments.length > 0 && (
                    <Badge className="bg-white text-purple-600 border-0 text-xs px-1.5 py-0">
                      {application.adminComments.length}
                    </Badge>
                  )}
                </button>
                <button
                  onClick={handleExportToPDF}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm"
                >
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredApplications.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No applications found matching your criteria.</p>
        </div>
      )}

      {/* Review Modal */}
      <Dialog open={showReviewModal} onOpenChange={setShowReviewModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Review Application: {selectedApp?.businessName}</DialogTitle>
            <DialogDescription>
              Comprehensive review of vendor application details and documentation
            </DialogDescription>
          </DialogHeader>

          {selectedApp && (
            <div className="space-y-6">
              {/* Application Score Banner */}
              {selectedApp.applicationScore && (
                <div className={`p-4 rounded-xl ${
                  selectedApp.applicationScore >= 90 ? 'bg-green-100 border border-green-300' :
                  selectedApp.applicationScore >= 70 ? 'bg-blue-100 border border-blue-300' :
                  'bg-yellow-100 border border-yellow-300'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Award className={`w-8 h-8 ${
                        selectedApp.applicationScore >= 90 ? 'text-green-600' :
                        selectedApp.applicationScore >= 70 ? 'text-blue-600' :
                        'text-yellow-600'
                      }`} />
                      <div>
                        <p className="text-sm">Application Quality Score</p>
                        <p className="text-2xl">{selectedApp.applicationScore}/100</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-600">Score breakdown:</p>
                      <p className="text-xs text-gray-600">Requirements: {((selectedApp.requirements.filter(r => r.submitted).length / selectedApp.requirements.length) * 50).toFixed(0)}/50</p>
                      <p className="text-xs text-gray-600">Menu Items: {Math.min(selectedApp.menuItems.length * 5, 25)}/25</p>
                      <p className="text-xs text-gray-600">Processing Speed: 25/25</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Business Information */}
              <div>
                <h3 className="text-lg mb-3 pb-2 border-b flex items-center gap-2">
                  <User className="w-5 h-5 text-[#28a745]" />
                  Business Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Business Name</p>
                    <p className="text-sm">{selectedApp.businessName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Owner Name</p>
                    <p className="text-sm">{selectedApp.ownerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Contact Number</p>
                    <p className="text-sm">{selectedApp.contact}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email Address</p>
                    <p className="text-sm">{selectedApp.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Cuisine Type</p>
                    <p className="text-sm">{selectedApp.cuisineType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Vendor Type</p>
                    <Badge className={`${selectedApp.vendorType === 'Regular' ? 'bg-blue-500' : 'bg-purple-500'} text-white border-0`}>
                      {selectedApp.vendorType}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">
                      {selectedApp.vendorType === 'Regular' ? 'Monthly Rent' : 'Per Event Fee'}
                    </p>
                    <p className="text-sm">
                      ₱{selectedApp.rent.toLocaleString()}.00
                      {selectedApp.vendorType === 'Regular' ? '/month' : '/event'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Submission Date</p>
                    <p className="text-sm">{new Date(selectedApp.submittedDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              {/* Requirements Checklist with Expiry Tracking */}
              <div>
                <h3 className="text-lg mb-3 pb-2 border-b flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#28a745]" />
                  Requirements Status & Expiry Tracking
                </h3>
                <div className="space-y-2">
                  {selectedApp.requirements.map((req, index) => {
                    const daysUntilExpiry = req.expiryDate 
                      ? Math.floor((new Date(req.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
                      : null;
                    const isExpiringSoon = daysUntilExpiry !== null && daysUntilExpiry < 60 && daysUntilExpiry > 0;
                    
                    return (
                      <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${
                        isExpiringSoon ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50'
                      }`}>
                        <div className="flex items-center gap-2">
                          {req.submitted ? (
                            <CheckCircle className="w-5 h-5 text-[#28a745]" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-500" />
                          )}
                          <span className={`text-sm ${req.submitted ? 'text-[#212529]' : 'text-red-500'}`}>
                            {req.name}
                          </span>
                        </div>
                        {req.expiryDate && (
                          <div className="text-right">
                            <p className="text-xs text-gray-600">Expires: {new Date(req.expiryDate).toLocaleDateString()}</p>
                            {isExpiringSoon && (
                              <p className="text-xs text-yellow-700 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {daysUntilExpiry} days remaining
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Proposed Menu */}
              <div>
                <h3 className="text-lg mb-3 pb-2 border-b flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#28a745]" />
                  Proposed Menu Items ({selectedApp.menuItems.length})
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {selectedApp.menuItems.map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm">{item.name}</span>
                      <span className="text-sm">₱{item.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Average Price:</strong> ₱{(selectedApp.menuItems.reduce((sum, item) => sum + item.price, 0) / selectedApp.menuItems.length).toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Admin Notes */}
              <div>
                <h3 className="text-lg mb-3 pb-2 border-b flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#28a745]" />
                  Admin Notes / Rejection Reason
                </h3>
                <textarea
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Add notes or rejection reason here..."
                  className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#28a745]"
                  rows={4}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t">
                <button
                  onClick={handleApprove}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#28a745] text-white rounded-lg hover:bg-[#1e7e34] transition-colors"
                >
                  <CheckCircle className="w-5 h-5" />
                  Approve & Generate QR Code
                </button>
                <button
                  onClick={handleReject}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  <XCircle className="w-5 h-5" />
                  Reject & Notify
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Analytics Modal */}
      <Dialog open={showAnalyticsModal} onOpenChange={setShowAnalyticsModal}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Application Analytics Dashboard</DialogTitle>
            <DialogDescription>
              Insights and statistics about vendor applications
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <FileText className="w-6 h-6 text-green-600" />
                  <p className="text-sm text-gray-600">Total Applications</p>
                </div>
                <p className="text-3xl text-green-600">{totalApplications}</p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Award className="w-6 h-6 text-blue-600" />
                  <p className="text-sm text-gray-600">Average Score</p>
                </div>
                <p className="text-3xl text-blue-600">{avgScore.toFixed(1)}/100</p>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                  <p className="text-sm text-gray-600">Avg Completion</p>
                </div>
                <p className="text-3xl text-purple-600">{avgCompletion.toFixed(1)}%</p>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="w-6 h-6 text-yellow-600" />
                  <p className="text-sm text-gray-600">Pending Review</p>
                </div>
                <p className="text-3xl text-yellow-600">
                  {applications.filter(a => a.status === 'Under Review').length}
                </p>
              </div>
            </div>

            <div className="border-t pt-6">
              <h4 className="text-sm mb-3">Application Breakdown by Type</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Regular Vendors</span>
                    <span>{applications.filter(a => a.vendorType === 'Regular').length}/{totalApplications}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="h-3 rounded-full bg-blue-500"
                      style={{ width: `${(applications.filter(a => a.vendorType === 'Regular').length / totalApplications) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Event-Only Vendors</span>
                    <span>{applications.filter(a => a.vendorType === 'Event-Only').length}/{totalApplications}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="h-3 rounded-full bg-purple-500"
                      style={{ width: `${(applications.filter(a => a.vendorType === 'Event-Only').length / totalApplications) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h4 className="text-sm mb-3">Top Performing Applications</h4>
              <div className="space-y-2">
                {applications
                  .sort((a, b) => (b.applicationScore || 0) - (a.applicationScore || 0))
                  .slice(0, 3)
                  .map((app, index) => (
                    <div key={app.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          index === 0 ? 'bg-yellow-400' : index === 1 ? 'bg-gray-400' : 'bg-orange-400'
                        }`}>
                          <span className="text-white text-sm">#{index + 1}</span>
                        </div>
                        <div>
                          <p className="text-sm">{app.businessName}</p>
                          <p className="text-xs text-gray-600">{app.cuisineType}</p>
                        </div>
                      </div>
                      <Badge className="bg-green-600 text-white border-0">
                        {app.applicationScore}/100
                      </Badge>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Timeline Modal */}
      <Dialog open={showTimelineModal} onOpenChange={setShowTimelineModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Application Timeline: {selectedApp?.businessName}</DialogTitle>
            <DialogDescription>
              Complete history of application activities and updates
            </DialogDescription>
          </DialogHeader>

          {selectedApp?.timeline && selectedApp.timeline.length > 0 ? (
            <div className="space-y-4">
              {selectedApp.timeline.map((event, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-[#28a745] flex items-center justify-center">
                      <History className="w-5 h-5 text-white" />
                    </div>
                    {index < selectedApp.timeline!.length - 1 && (
                      <div className="w-0.5 h-full bg-gray-300 mt-2"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm">{event.action}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-600">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {event.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {event.by}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <History className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>No timeline events recorded yet.</p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Comments Modal */}
      <Dialog open={showCommentsModal} onOpenChange={setShowCommentsModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Admin Comments: {selectedApp?.businessName}</DialogTitle>
            <DialogDescription>
              Internal notes and communications about this application
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Existing Comments */}
            {selectedApp?.adminComments && selectedApp.adminComments.length > 0 ? (
              <div className="space-y-3">
                <h4 className="text-sm">Previous Comments</h4>
                {selectedApp.adminComments.map((comment, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <p className="text-sm mb-2">{comment.comment}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-600">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {comment.by}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(comment.date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-gray-500">
                <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p className="text-sm">No comments yet. Add the first one!</p>
              </div>
            )}

            {/* Add New Comment */}
            <div className="border-t pt-6">
              <h4 className="text-sm mb-3">Add New Comment</h4>
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Type your comment here... Vendor will be notified via email."
                className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#28a745]"
                rows={4}
              />
              <div className="flex gap-3 mt-3">
                <button
                  onClick={handleAddComment}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#28a745] text-white rounded-lg hover:bg-[#1e7e34] transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Post Comment & Notify Vendor
                </button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
