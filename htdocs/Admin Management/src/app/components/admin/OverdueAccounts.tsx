import React, { useState } from 'react';
import { AlertTriangle, Phone, Mail, CheckCircle, Clock, MessageSquare } from 'lucide-react';

interface OverdueAccount {
  id: string;
  vendor: string;
  stall: string;
  amountOwed: number;
  daysOverdue: number;
  lastPaymentDate: string;
  contact: {
    phone: string;
    email: string;
  };
  followUpStatus: 'pending' | 'contacted' | 'payment_promised' | 'payment_arranged';
  lastFollowUp?: string;
  notes?: string;
}

const mockOverdueAccounts: OverdueAccount[] = [
  {
    id: '1',
    vendor: 'Amir Hassan',
    stall: '🥙 Authentic Turkish Shawarma & Biryani',
    amountOwed: 9000,
    daysOverdue: 28,
    lastPaymentDate: '2024-05-15',
    contact: {
      phone: '+63 919 345 6789',
      email: 'amir.hassan@turkishflavors.com',
    },
    followUpStatus: 'pending',
    notes: 'Initial payment demand not responded to',
  },
  {
    id: '2',
    vendor: 'Roberto Cruz',
    stall: '🌭 Hungarian Supreme Menu',
    amountOwed: 7500,
    daysOverdue: 15,
    lastPaymentDate: '2024-05-20',
    contact: {
      phone: '+63 918 234 5678',
      email: 'roberto.cruz@hungariansupreme.com',
    },
    followUpStatus: 'contacted',
    lastFollowUp: '2024-07-05',
    notes: 'Vendor promised payment by July 20',
  },
  {
    id: '3',
    vendor: 'Angela Reyes',
    stall: '🥟 ILOCOS EMPANADA - El Angelicious',
    amountOwed: 6500,
    daysOverdue: 8,
    lastPaymentDate: '2024-06-02',
    contact: {
      phone: '+63 920 456 7890',
      email: 'angela.reyes@elangelicious.com',
    },
    followUpStatus: 'payment_promised',
    lastFollowUp: '2024-07-08',
    notes: 'Promised payment within 5 days',
  },
];

export function OverdueAccounts() {
  const [accounts, setAccounts] = useState(mockOverdueAccounts);
  const [selectedAccount, setSelectedAccount] = useState<OverdueAccount | null>(null);
  const [showFollowUpForm, setShowFollowUpForm] = useState(false);
  const [followUpNotes, setFollowUpNotes] = useState('');
  const [followUpStatus, setFollowUpStatus] = useState<'pending' | 'contacted' | 'payment_promised' | 'payment_arranged'>('pending');

  const totalOwed = accounts.reduce((sum, acc) => sum + acc.amountOwed, 0);
  const sortedAccounts = [...accounts].sort((a, b) => b.daysOverdue - a.daysOverdue);

  const getFollowUpColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-red-100 text-red-800';
      case 'contacted':
        return 'bg-orange-100 text-orange-800';
      case 'payment_promised':
        return 'bg-yellow-100 text-yellow-800';
      case 'payment_arranged':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleFollowUp = () => {
    if (selectedAccount) {
      const updated = accounts.map((acc) =>
        acc.id === selectedAccount.id
          ? {
              ...acc,
              followUpStatus,
              lastFollowUp: new Date().toISOString().split('T')[0],
              notes: followUpNotes,
            }
          : acc
      );
      setAccounts(updated);
      setSelectedAccount(null);
      setShowFollowUpForm(false);
      setFollowUpNotes('');
      setFollowUpStatus('pending');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Overdue Accounts</h1>
        <p className="text-gray-600 mt-1">Track and manage overdue rental payments</p>
      </div>

      {/* Alert Panel */}
      <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-8 h-8 text-red-600 flex-shrink-0 mt-1" />
          <div>
            <h2 className="text-xl font-bold text-red-900 mb-2">Outstanding Collections</h2>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-red-700">Total Overdue Amount</p>
                <p className="text-2xl font-bold text-red-600">₱{totalOwed.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-red-700">Overdue Accounts</p>
                <p className="text-2xl font-bold text-red-600">{accounts.length}</p>
              </div>
              <div>
                <p className="text-sm text-red-700">Average Days Overdue</p>
                <p className="text-2xl font-bold text-red-600">
                  {Math.round(accounts.reduce((sum, acc) => sum + acc.daysOverdue, 0) / accounts.length)} days
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Follow-up Status Summary */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { status: 'pending', label: 'Pending Follow-up', color: 'bg-red-100 text-red-800' },
          { status: 'contacted', label: 'Contacted', color: 'bg-orange-100 text-orange-800' },
          { status: 'payment_promised', label: 'Payment Promised', color: 'bg-yellow-100 text-yellow-800' },
          { status: 'payment_arranged', label: 'Payment Arranged', color: 'bg-blue-100 text-blue-800' },
        ].map((item) => (
          <div key={item.status} className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm font-medium mb-2">{item.label}</p>
            <p className="text-2xl font-bold text-gray-800">
              {accounts.filter((acc) => acc.followUpStatus === item.status).length}
            </p>
          </div>
        ))}
      </div>

      {/* Overdue Accounts List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-800">Priority Collections List</h2>
        {sortedAccounts.map((account) => (
          <div
            key={account.id}
            className="bg-white rounded-lg shadow p-6 border-l-4 border-red-500 hover:shadow-lg transition"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-800">{account.vendor}</h3>
                <p className="text-gray-600 text-sm">{account.stall}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getFollowUpColor(account.followUpStatus)}`}>
                {account.followUpStatus.replace(/_/g, ' ')}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-4">
              <div className="bg-red-50 p-4 rounded-lg">
                <p className="text-xs text-gray-600">Amount Owed</p>
                <p className="text-xl font-bold text-red-600">₱{account.amountOwed.toLocaleString()}</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <p className="text-xs text-gray-600">Days Overdue</p>
                <p className="text-xl font-bold text-orange-600">{account.daysOverdue}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-xs text-gray-600">Last Payment</p>
                <p className="text-lg font-semibold text-gray-800">{new Date(account.lastPaymentDate).toLocaleDateString()}</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-xs text-gray-600">Last Follow-up</p>
                <p className="text-lg font-semibold text-gray-800">
                  {account.lastFollowUp ? new Date(account.lastFollowUp).toLocaleDateString() : 'Never'}
                </p>
              </div>
            </div>

            {account.notes && (
              <div className="bg-blue-50 p-3 rounded-lg mb-4 border border-blue-200">
                <p className="text-sm text-blue-900">{account.notes}</p>
              </div>
            )}

            <div className="flex items-center gap-4 pt-4 border-t">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-500" />
                <a href={`tel:${account.contact.phone}`} className="text-blue-600 hover:underline text-sm">
                  {account.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-500" />
                <a href={`mailto:${account.contact.email}`} className="text-blue-600 hover:underline text-sm">
                  {account.contact.email}
                </a>
              </div>
              <div className="ml-auto space-x-2">
                <button
                  onClick={() => {
                    setSelectedAccount(account);
                    setFollowUpStatus(account.followUpStatus);
                    setFollowUpNotes(account.notes || '');
                    setShowFollowUpForm(true);
                  }}
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition"
                >
                  <MessageSquare className="w-4 h-4 inline mr-2" />
                  Update Follow-up
                </button>
                <button className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition">
                  Mark as Paid
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Follow-up Form Modal */}
      {showFollowUpForm && selectedAccount && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-2xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Update Follow-up Status</h2>
            <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="font-semibold text-gray-800">{selectedAccount.vendor}</p>
              <p className="text-sm text-gray-600">{selectedAccount.stall} - ₱{selectedAccount.amountOwed.toLocaleString()} owed</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Follow-up Status</label>
                <select
                  value={followUpStatus}
                  onChange={(e) => setFollowUpStatus(e.target.value as any)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="pending">Pending Follow-up</option>
                  <option value="contacted">Contacted</option>
                  <option value="payment_promised">Payment Promised</option>
                  <option value="payment_arranged">Payment Arranged</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Notes</label>
                <textarea
                  value={followUpNotes}
                  onChange={(e) => setFollowUpNotes(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Record details of your follow-up action..."
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowFollowUpForm(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleFollowUp}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition"
              >
                Save Follow-up
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
