import { useState } from 'react';
import { QrCode, ChevronRight } from 'lucide-react';

interface QRScannerProps {
  onTableSet: (tableNumber: string) => void;
}

export function QRScanner({ onTableSet }: QRScannerProps) {
  const [tableNumber, setTableNumber] = useState('');
  const [showManual, setShowManual] = useState(false);

  const handleSimulateScan = () => {
    const randomTable = Math.floor(Math.random() * 50) + 1;
    const tableNum = String(randomTable);
    setTableNumber(tableNum);
    setTimeout(() => onTableSet(tableNum), 500);
  };

  const handleManualEntry = () => {
    if (tableNumber && parseInt(tableNumber) >= 1 && parseInt(tableNumber) <= 50) {
      onTableSet(tableNumber);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0fdf4] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-green-600 mb-2">Mercato Centrale Bridgetowne</h1>
          <p className="text-gray-600">Welcome to our food hall</p>
          <p className="text-sm text-gray-500 mt-1">Open: 3:00 PM - 12:00 AM</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="flex flex-col items-center">
            <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <QrCode className="w-16 h-16 text-[#22c55e]" />
            </div>

            <h2 className="mb-2 text-gray-900">Scan QR Code</h2>
            <p className="text-gray-600 text-center mb-6">
              Scan the QR code on your table to start ordering
            </p>

            <button
              onClick={handleSimulateScan}
              className="w-full bg-[#22c55e] text-white py-4 rounded-xl hover:bg-green-600 transition-colors mb-4"
            >
              Simulate QR Scan
            </button>

            <button
              onClick={() => setShowManual(!showManual)}
              className="text-[#22c55e] hover:text-green-600"
            >
              Enter table number manually
            </button>
          </div>
        </div>

        {showManual && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <label className="block text-gray-700 mb-2">Table Number</label>
            <div className="flex gap-2">
              <input
                type="number"
                min="1"
                max="50"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                placeholder="Enter 1-50"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22c55e] focus:border-transparent"
              />
              <button
                onClick={handleManualEntry}
                disabled={!tableNumber || parseInt(tableNumber) < 1 || parseInt(tableNumber) > 50}
                className="bg-[#22c55e] text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
              >
                Go <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
