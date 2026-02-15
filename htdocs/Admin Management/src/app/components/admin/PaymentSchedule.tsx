import React, { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';

interface PaymentScheduleItem {
  id: string;
  vendor: string;
  stall: string;
  dueDate: string;
  amount: number;
  status: 'upcoming' | 'due' | 'overdue' | 'paid';
  daysUntilDue?: number;
  daysOverdue?: number;
  paymentReceivedDate?: string;
}

const mockSchedule: PaymentScheduleItem[] = [
  {
    id: '1',
    vendor: 'Marco Rossi',
    stall: 'Pizzeria Roma',
    dueDate: '2024-07-10',
    amount: 1200,
    status: 'paid',
    paymentReceivedDate: '2024-07-05',
  },
  {
    id: '2',
    vendor: 'Anna Bianchi',
    stall: 'Caffe Verde',
    dueDate: '2024-07-10',
    amount: 800,
    status: 'upcoming',
    daysUntilDue: 3,
  },
  {
    id: '3',
    vendor: 'Giulio Verdi',
    stall: 'Gelato Delizioso',
    dueDate: '2024-06-10',
    amount: 950,
    status: 'overdue',
    daysOverdue: 28,
  },
  {
    id: '4',
    vendor: 'Sofia Moretti',
    stall: 'Panini House',
    dueDate: '2024-07-15',
    amount: 1000,
    status: 'upcoming',
    daysUntilDue: 8,
  },
];

export function PaymentSchedule() {
  const [schedule, setSchedule] = useState(mockSchedule);
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [currentDate, setCurrentDate] = useState(new Date(2024, 6, 1));
  const [filterStatus, setFilterStatus] = useState('all');

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      case 'due':
        return 'bg-orange-100 text-orange-800';
      case 'upcoming':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getScheduleForDay = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return schedule.filter((item) => item.dueDate === dateStr);
  };

  const filteredSchedule = schedule.filter((item) => {
    return filterStatus === 'all' || item.status === filterStatus;
  });

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Payment Schedule</h1>
          <p className="text-gray-600 mt-1">Manage payment due dates and track schedule</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('calendar')}
            className={`px-4 py-2 rounded-lg transition ${
              viewMode === 'calendar'
                ? 'bg-green-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Calendar
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 rounded-lg transition ${
              viewMode === 'list'
                ? 'bg-green-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            List
          </button>
        </div>
      </div>

      {viewMode === 'calendar' ? (
        <div className="bg-white rounded-lg shadow p-6">
          {/* Month Navigation */}
          <div className="flex justify-between items-center mb-6">
            <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-lg transition">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold text-gray-800">{monthName}</h2>
            <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-lg transition">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2 mb-6">
            {/* Day headers */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-center font-bold text-gray-600 py-2">
                {day}
              </div>
            ))}

            {/* Empty cells for days before month starts */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="bg-gray-50 rounded-lg p-2 h-24" />
            ))}

            {/* Calendar days */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const daySchedule = getScheduleForDay(day);
              return (
                <div
                  key={day}
                  className="border border-gray-200 rounded-lg p-2 h-24 overflow-hidden hover:shadow-lg transition cursor-pointer"
                >
                  <div className="font-semibold text-gray-700 mb-1">{day}</div>
                  <div className="space-y-1">
                    {daySchedule.map((item) => (
                      <div
                        key={item.id}
                        className={`text-xs px-2 py-1 rounded truncate ${getStatusColor(item.status)}`}
                        title={item.vendor}
                      >
                        {item.vendor}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 pt-4 border-t">
            {['paid', 'overdue', 'due', 'upcoming'].map((status) => (
              <div key={status} className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded ${getStatusColor(status)}`} />
                <span className="text-sm text-gray-600 capitalize">{status}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // List View
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center gap-4">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="all">All Status</option>
                <option value="paid">Paid</option>
                <option value="overdue">Overdue</option>
                <option value="due">Due Today</option>
                <option value="upcoming">Upcoming</option>
              </select>
              <div className="text-sm text-gray-600">
                {filteredSchedule.length} payment{filteredSchedule.length !== 1 ? 's' : ''}
              </div>
            </div>
          </div>

          {filteredSchedule.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
              No payments found with selected status
            </div>
          ) : (
            filteredSchedule.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow p-4 border-l-4 border-green-500 hover:shadow-lg transition">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-bold text-gray-800">{item.vendor}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{item.stall}</p>
                    <div className="grid grid-cols-4 gap-4">
                      <div>
                        <p className="text-xs text-gray-600">Due Date</p>
                        <p className="font-semibold text-gray-800">{new Date(item.dueDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Amount Due</p>
                        <p className="font-bold text-green-600">${item.amount}</p>
                      </div>
                      {item.daysUntilDue !== undefined && (
                        <div>
                          <p className="text-xs text-gray-600">Days Until Due</p>
                          <p className="font-semibold text-blue-600">{item.daysUntilDue} days</p>
                        </div>
                      )}
                      {item.daysOverdue !== undefined && (
                        <div>
                          <p className="text-xs text-gray-600">Days Overdue</p>
                          <div className="flex items-center gap-1">
                            <AlertCircle className="w-4 h-4 text-red-500" />
                            <p className="font-semibold text-red-600">{item.daysOverdue} days</p>
                          </div>
                        </div>
                      )}
                      {item.paymentReceivedDate && (
                        <div>
                          <p className="text-xs text-gray-600">Paid On</p>
                          <p className="font-semibold text-green-600">{new Date(item.paymentReceivedDate).toLocaleDateString()}</p>
                        </div>
                      )}
                    </div>
                  </div>
                  <button className="ml-4 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition">
                    Details
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
