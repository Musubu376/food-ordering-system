export function AutoRefreshIndicator() {
  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white border-2 border-[#22c55e] rounded-full px-6 py-3 shadow-lg">
      <div className="flex items-center gap-3">
        <span className="w-3 h-3 bg-[#22c55e] rounded-full animate-pulse"></span>
        <span className="text-gray-700" style={{ fontSize: '14px', fontWeight: '600' }}>
          Auto-refreshing every 3 seconds
        </span>
      </div>
    </div>
  );
}
