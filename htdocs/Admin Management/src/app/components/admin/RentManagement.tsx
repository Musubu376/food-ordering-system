import React, { useState } from 'react';
import { Search, DollarSign, Calendar, AlertCircle, CheckCircle2, Filter } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';

interface PaymentHistory {
  month: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  paidDate?: string;
  dueDate: string;
}

interface EventSchedule {
  eventName: string;
  eventDate: string;
  fee: number;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
  paymentStatus: 'Paid' | 'Pending';
}

interface Vendor {
  id: string;
  name: string;
  logo: string;
  cuisineType: string;
  contact: string;
  vendorType: 'Regular' | 'Event-Only';
  monthlyRent?: number;
  eventFee?: number;
  paymentHistory?: PaymentHistory[];
  eventSchedule?: EventSchedule[];
}

const vendors: Vendor[] = [
  {
    id: 'V001',
    name: 'Binhí Coffee',
    logo: '☕',
    cuisineType: 'Coffee & Beverages',
    contact: '+63 917 111 2222',
    vendorType: 'Regular',
    monthlyRent: 8000,
    paymentHistory: [
      { month: 'December 2025', amount: 8000, status: 'Paid', paidDate: '2025-12-01', dueDate: '2025-12-01' },
      { month: 'January 2026', amount: 8000, status: 'Paid', paidDate: '2026-01-01', dueDate: '2026-01-01' },
      { month: 'February 2026', amount: 8000, status: 'Pending', dueDate: '2026-02-01' },
    ],
  },
  {
    id: 'V002',
    name: 'Hungarian Supreme',
    logo: '🌭',
    cuisineType: 'Hungarian & Sandwiches',
    contact: '+63 918 222 3333',
    vendorType: 'Regular',
    monthlyRent: 8000,
    paymentHistory: [
      { month: 'December 2025', amount: 8000, status: 'Paid', paidDate: '2025-12-01', dueDate: '2025-12-01' },
      { month: 'January 2026', amount: 8000, status: 'Paid', paidDate: '2026-01-01', dueDate: '2026-01-01' },
      { month: 'February 2026', amount: 8000, status: 'Pending', dueDate: '2026-02-01' },
    ],
  },
  {
    id: 'V003',
    name: 'Authentic Turkish Shawarma',
    logo: '🥙',
    cuisineType: 'Turkish & Middle Eastern',
    contact: '+63 919 333 4444',
    vendorType: 'Regular',
    monthlyRent: 8000,
    paymentHistory: [
      { month: 'December 2025', amount: 8000, status: 'Paid', paidDate: '2025-12-01', dueDate: '2025-12-01' },
      { month: 'January 2026', amount: 8000, status: 'Overdue', dueDate: '2026-01-01' },
      { month: 'February 2026', amount: 8000, status: 'Pending', dueDate: '2026-02-01' },
    ],
  },
  {
    id: 'V004',
    name: 'El Angelicious Ilocos Empanada',
    logo: '🥟',
    cuisineType: 'Filipino Street Food',
    contact: '+63 920 444 5555',
    vendorType: 'Regular',
    monthlyRent: 8000,
    paymentHistory: [
      { month: 'December 2025', amount: 8000, status: 'Paid', paidDate: '2025-12-01', dueDate: '2025-12-01' },
      { month: 'January 2026', amount: 8000, status: 'Paid', paidDate: '2026-01-01', dueDate: '2026-01-01' },
      { month: 'February 2026', amount: 8000, status: 'Pending', dueDate: '2026-02-01' },
    ],
  },
  {
    id: 'V005',
    name: 'Filipino Rice Meals',
    logo: '🍚',
    cuisineType: 'Filipino',
    contact: '+63 921 555 6666',
    vendorType: 'Regular',
    monthlyRent: 8000,
    paymentHistory: [
      { month: 'December 2025', amount: 8000, status: 'Paid', paidDate: '2025-12-01', dueDate: '2025-12-01' },
      { month: 'January 2026', amount: 8000, status: 'Paid', paidDate: '2026-01-01', dueDate: '2026-01-01' },
      { month: 'February 2026', amount: 8000, status: 'Pending', dueDate: '2026-02-01' },
    ],
  },
  {
    id: 'V006',
    name: 'K-POP Korean Street Food',
    logo: '🇰🇷',
    cuisineType: 'Korean Street Food',
    contact: '+63 922 666 7777',
    vendorType: 'Regular',
    monthlyRent: 8000,
    paymentHistory: [
      { month: 'December 2025', amount: 8000, status: 'Paid', paidDate: '2025-12-01', dueDate: '2025-12-01' },
      { month: 'January 2026', amount: 8000, status: 'Paid', paidDate: '2026-01-01', dueDate: '2026-01-01' },
      { month: 'February 2026', amount: 8000, status: 'Pending', dueDate: '2026-02-01' },
    ],
  },
  {
    id: 'V007',
    name: 'Gourmet Taco Stand',
    logo: '🌮',
    cuisineType: 'Mexican',
    contact: '+63 923 777 8888',
    vendorType: 'Event-Only',
    eventFee: 2500,
    eventSchedule: [
      { eventName: 'Weekend Food Festival', eventDate: '2026-01-18', fee: 2500, status: 'Upcoming', paymentStatus: 'Paid' },
      { eventName: 'Valentine\'s Special Event', eventDate: '2026-02-14', fee: 2500, status: 'Upcoming', paymentStatus: 'Pending' },
      { eventName: 'Christmas Food Fair', eventDate: '2025-12-20', fee: 2500, status: 'Completed', paymentStatus: 'Paid' },
      { eventName: 'New Year Celebration', eventDate: '2025-12-31', fee: 2500, status: 'Completed', paymentStatus: 'Paid' },
    ],
  },
  {
    id: 'V008',
    name: 'Artisan Dessert Bar',
    logo: '🍰',
    cuisineType: 'Desserts & Pastries',
    contact: '+63 924 888 9999',
    vendorType: 'Event-Only',
    eventFee: 2500,
    eventSchedule: [
      { eventName: 'Valentine\'s Day Special', eventDate: '2026-02-14', fee: 2500, status: 'Upcoming', paymentStatus: 'Pending' },
      { eventName: 'Easter Sweets Fair', eventDate: '2026-04-20', fee: 2500, status: 'Upcoming', paymentStatus: 'Pending' },
      { eventName: 'Holiday Sweets Fair', eventDate: '2025-12-25', fee: 2500, status: 'Completed', paymentStatus: 'Paid' },
    ],
  },
  {
    id: 'V009',
    name: 'BBQ Masters Pop-Up',
    logo: '🍖',
    cuisineType: 'BBQ & Grilled',
    contact: '+63 925 999 0000',
    vendorType: 'Event-Only',
    eventFee: 2500,
    eventSchedule: [
      { eventName: 'Summer BBQ Fest', eventDate: '2026-03-15', fee: 2500, status: 'Upcoming', paymentStatus: 'Paid' },
      { eventName: 'Holiday BBQ Special', eventDate: '2025-12-28', fee: 2500, status: 'Completed', paymentStatus: 'Paid' },
    ],
  },
];

export function RentManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'All' | 'Regular' | 'Event-Only'>('All');
  const [filterStatus, setFilterStatus] = useState<'All' | 'Paid' | 'Pending' | 'Overdue'>('All');
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'All' || vendor.vendorType === filterType;
    
    if (filterStatus === 'All') {
      return matchesSearch && matchesType;
    }
    
    // Filter by payment status
    if (vendor.vendorType === 'Regular') {
      const hasStatus = vendor.paymentHistory?.some(p => p.status === filterStatus);
      return matchesSearch && matchesType && hasStatus;
    } else {
      const hasStatus = vendor.eventSchedule?.some(e => e.paymentStatus === filterStatus);
      return matchesSearch && matchesType && hasStatus;
    }
  });

  const handleViewDetails = (vendor: Vendor) => {
    setSelectedVendor(vendor);
    setShowDetailsModal(true);
  };

  // Calculate summary stats
  const totalRegularVendors = vendors.filter(v => v.vendorType === 'Regular').length;
  const totalEventVendors = vendors.filter(v => v.vendorType === 'Event-Only').length;
  const overduePayments = vendors.filter(v => 
    v.paymentHistory?.some(p => p.status === 'Overdue')
  ).length;
  const pendingPayments = vendors.reduce((count, v) => {
    if (v.vendorType === 'Regular') {
      return count + (v.paymentHistory?.filter(p => p.status === 'Pending').length || 0);
    } else {
      return count + (v.eventSchedule?.filter(e => e.paymentStatus === 'Pending' && e.status === 'Upcoming').length || 0);
    }
  }, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Rent & Payment Management</h1>
        <p className="text-sm text-gray-600 mt-1">Manage vendor rent payments and event fees</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Regular Vendors</p>
              <p className="text-3xl mt-1">{totalRegularVendors}</p>
              <p className="text-xs text-gray-600 mt-1">₱8,000/month each</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-500" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Event-Only Vendors</p>
              <p className="text-3xl mt-1">{totalEventVendors}</p>
              <p className="text-xs text-gray-600 mt-1">₱2,500/event each</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-500" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending Payments</p>
              <p className="text-3xl mt-1">{pendingPayments}</p>
              <p className="text-xs text-gray-600 mt-1">Awaiting payment</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-yellow-500" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Overdue Payments</p>
              <p className="text-3xl mt-1">{overduePayments}</p>
              <p className="text-xs text-gray-600 mt-1">Requires follow-up</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <div className="flex flex-col gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search vendors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#28a745]"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            <div className="flex gap-2">
              <span className="text-sm text-gray-600 self-center">Type:</span>
              {(['All', 'Regular', 'Event-Only'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                    filterType === type
                      ? 'bg-[#28a745] text-white'
                      : 'border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <span className="text-sm text-gray-600 self-center">Status:</span>
              {(['All', 'Paid', 'Pending', 'Overdue'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                    filterStatus === status
                      ? 'bg-[#28a745] text-white'
                      : 'border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Vendors List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredVendors.map((vendor) => (
          <div key={vendor.id} className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-3xl">
                  {vendor.logo}
                </div>
                <div>
                  <h3 className="text-lg">{vendor.name}</h3>
                  <p className="text-sm text-gray-600">{vendor.cuisineType}</p>
                  <Badge className={`${vendor.vendorType === 'Regular' ? 'bg-blue-500' : 'bg-purple-500'} text-white border-0 mt-1 text-xs`}>
                    {vendor.vendorType}
                  </Badge>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">
                  {vendor.vendorType === 'Regular' ? 'Monthly Rent' : 'Event Fee'}
                </p>
                <p className="text-xl text-[#28a745]">
                  ₱{(vendor.monthlyRent || vendor.eventFee || 0).toLocaleString()}
                </p>
              </div>
            </div>

            {vendor.vendorType === 'Regular' ? (
              <div className="space-y-2">
                <p className="text-sm font-semibold mb-2">Recent Payments</p>
                {vendor.paymentHistory?.slice(0, 2).map((payment, index) => {
                  const getStatusColor = (status: string) => {
                    switch (status) {
                      case 'Paid': return 'bg-[#28a745]';
                      case 'Pending': return 'bg-yellow-500';
                      case 'Overdue': return 'bg-red-500';
                      default: return 'bg-gray-500';
                    }
                  };

                  return (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm">{payment.month}</p>
                        <p className="text-xs text-gray-600">Due: {new Date(payment.dueDate).toLocaleDateString()}</p>
                      </div>
                      <Badge className={`${getStatusColor(payment.status)} text-white border-0`}>
                        {payment.status}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-sm font-semibold mb-2">Upcoming Events</p>
                {vendor.eventSchedule?.filter(e => e.status === 'Upcoming').slice(0, 2).map((event, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm">{event.eventName}</p>
                      <p className="text-xs text-gray-600">{new Date(event.eventDate).toLocaleDateString()}</p>
                    </div>
                    <Badge className={`${event.paymentStatus === 'Paid' ? 'bg-[#28a745]' : 'bg-yellow-500'} text-white border-0`}>
                      {event.paymentStatus}
                    </Badge>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => handleViewDetails(vendor)}
              className="w-full mt-4 px-4 py-2 bg-[#28a745] text-white rounded-lg hover:bg-[#1e7e34] transition-colors"
            >
              View Full Details
            </button>
          </div>
        ))}
      </div>

      {/* Details Modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <span className="text-3xl">{selectedVendor?.logo}</span>
              <div>
                <p className="text-xl">{selectedVendor?.name}</p>
                <p className="text-sm text-gray-600">{selectedVendor?.cuisineType}</p>
              </div>
            </DialogTitle>
            <DialogDescription className="text-sm text-gray-600">
              Detailed information about the vendor and their payment/event schedule.
            </DialogDescription>
          </DialogHeader>

          {selectedVendor && (
            <div className="space-y-6">
              {/* Vendor Info */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Vendor ID</p>
                  <p className="text-sm">{selectedVendor.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Vendor Type</p>
                  <Badge className={`${selectedVendor.vendorType === 'Regular' ? 'bg-blue-500' : 'bg-purple-500'} text-white border-0`}>
                    {selectedVendor.vendorType}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Contact</p>
                  <p className="text-sm">{selectedVendor.contact}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">
                    {selectedVendor.vendorType === 'Regular' ? 'Monthly Rent' : 'Event Fee'}
                  </p>
                  <p className="text-sm text-[#28a745]">
                    ₱{(selectedVendor.monthlyRent || selectedVendor.eventFee || 0).toLocaleString()}.00
                  </p>
                </div>
              </div>

              {/* Payment/Event Details */}
              {selectedVendor.vendorType === 'Regular' ? (
                <>
                  <div className="bg-[#d4edda] border border-[#28a745] rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg text-[#1e7e34]">Monthly Rent</h3>
                      <p className="text-2xl text-[#28a745]">₱{selectedVendor.monthlyRent?.toLocaleString()}.00</p>
                    </div>
                    <p className="text-sm text-gray-700">Payment due on the 1st of each month</p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-lg">Payment History</h3>
                    {selectedVendor.paymentHistory?.map((payment, index) => {
                      const getPaymentStatusColor = (status: string) => {
                        switch (status) {
                          case 'Paid': return 'bg-[#28a745]';
                          case 'Pending': return 'bg-yellow-500';
                          case 'Overdue': return 'bg-red-500';
                          default: return 'bg-gray-500';
                        }
                      };

                      return (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="text-sm font-semibold">{payment.month}</p>
                              <p className="text-xs text-gray-600 mt-1">
                                Due Date: {new Date(payment.dueDate).toLocaleDateString()}
                              </p>
                              {payment.paidDate && (
                                <p className="text-xs text-gray-600">
                                  Paid Date: {new Date(payment.paidDate).toLocaleDateString()}
                                </p>
                              )}
                            </div>
                            <div className="text-right">
                              <p className="text-lg">₱{payment.amount.toLocaleString()}.00</p>
                              <Badge className={`${getPaymentStatusColor(payment.status)} text-white border-0 mt-1`}>
                                {payment.status}
                              </Badge>
                            </div>
                          </div>
                          {payment.status === 'Pending' && (
                            <button className="w-full mt-2 px-4 py-2 bg-[#28a745] text-white rounded-lg hover:bg-[#1e7e34] transition-colors text-sm">
                              Mark as Paid
                            </button>
                          )}
                          {payment.status === 'Overdue' && (
                            <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
                              <AlertCircle className="w-4 h-4" />
                              <span>Payment overdue - please follow up with vendor</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-purple-50 border border-purple-300 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg text-purple-800">Event Fee</h3>
                      <p className="text-2xl text-purple-600">₱{selectedVendor.eventFee?.toLocaleString()}.00 per event</p>
                    </div>
                    <p className="text-sm text-gray-700">Payment due before each event start</p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-lg">Event Schedule</h3>
                    {selectedVendor.eventSchedule?.map((event, index) => {
                      const getEventStatusColor = (status: string) => {
                        switch (status) {
                          case 'Upcoming': return 'bg-blue-500';
                          case 'Completed': return 'bg-gray-500';
                          case 'Cancelled': return 'bg-red-500';
                          default: return 'bg-gray-500';
                        }
                      };

                      const getPaymentStatusColor = (status: string) => {
                        return status === 'Paid' ? 'bg-[#28a745]' : 'bg-yellow-500';
                      };

                      return (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="text-sm font-semibold">{event.eventName}</p>
                              <p className="text-xs text-gray-600 mt-1 flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {new Date(event.eventDate).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-lg">₱{event.fee.toLocaleString()}.00</p>
                              <div className="flex flex-col gap-1 mt-1">
                                <Badge className={`${getEventStatusColor(event.status)} text-white border-0`}>
                                  {event.status}
                                </Badge>
                                <Badge className={`${getPaymentStatusColor(event.paymentStatus)} text-white border-0`}>
                                  {event.paymentStatus}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          {event.paymentStatus === 'Pending' && event.status === 'Upcoming' && (
                            <button className="w-full mt-2 px-4 py-2 bg-[#28a745] text-white rounded-lg hover:bg-[#1e7e34] transition-colors text-sm">
                              Mark Payment as Received
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}