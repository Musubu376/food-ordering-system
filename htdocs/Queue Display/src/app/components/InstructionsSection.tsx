export function InstructionsSection() {
  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-8 shadow-md">
      <h2 className="text-center text-gray-800 mb-8" style={{ fontSize: '28px', fontWeight: '800' }}>
        How to Collect Your Order
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-[#22c55e] text-white rounded-full flex items-center justify-center mx-auto mb-4" style={{ fontSize: '32px', fontWeight: '800' }}>
            1
          </div>
          <p className="text-gray-700" style={{ fontSize: '16px', fontWeight: '600' }}>
            Watch for your queue number on this display
          </p>
        </div>
        
        <div className="text-center">
          <div className="w-16 h-16 bg-[#22c55e] text-white rounded-full flex items-center justify-center mx-auto mb-4" style={{ fontSize: '32px', fontWeight: '800' }}>
            2
          </div>
          <p className="text-gray-700" style={{ fontSize: '16px', fontWeight: '600' }}>
            When your number appears in Ready, proceed to counter
          </p>
        </div>
        
        <div className="text-center">
          <div className="w-16 h-16 bg-[#22c55e] text-white rounded-full flex items-center justify-center mx-auto mb-4" style={{ fontSize: '32px', fontWeight: '800' }}>
            3
          </div>
          <p className="text-gray-700" style={{ fontSize: '16px', fontWeight: '600' }}>
            Show your order number and pay at the counter
          </p>
        </div>
      </div>
    </div>
  );
}
