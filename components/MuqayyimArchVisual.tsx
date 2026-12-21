interface MuqayyimArchVisualProps {
  compact?: boolean;
}

export function MuqayyimArchVisual({ compact = false }: MuqayyimArchVisualProps) {
  return (
    <div
      className={`w-full h-full bg-[#090c0b] flex flex-col justify-center items-center relative overflow-hidden ${
        compact ? "p-4" : "p-6 sm:p-8"
      }`}
    >
      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #1f2d28 1px, transparent 1px), linear-gradient(to bottom, #1f2d28 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 w-full max-w-lg space-y-2.5 font-mono text-[10px] sm:text-xs">
        {/* Top Row: Client -> Gateway */}
        <div className="flex items-center justify-center gap-2">
          <div className="px-2.5 py-1.5 rounded border border-[#2a3a35] bg-[#111716] text-[#e8e8f0]">
            React + Vite UI
          </div>
          <span className="text-[#00e5a0]">──▶</span>
          <div className="px-2.5 py-1.5 rounded border border-[#00e5a0]/60 bg-[#00e5a0]/10 text-[#00e5a0] font-semibold">
            API Gateway
          </div>
        </div>

        <div className="text-center text-[#00e5a0]/70 leading-none">│</div>

        {/* Middle Row: 4 Microservices */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
          <div className="px-2 py-2 rounded border border-[#2a2a32] bg-[#111114] text-center">
            <div className="text-[#00e5a0] font-semibold">CV Parser</div>
            <div className="text-[#8f8fa3] text-[9px] mt-0.5">Profile Builder</div>
          </div>
          <div className="px-2 py-2 rounded border border-[#00e5a0]/40 bg-[#111716] text-center">
            <div className="text-[#00e5a0] font-semibold">FAISS Match</div>
            <div className="text-[#8f8fa3] text-[9px] mt-0.5">bge-small vec</div>
          </div>
          <div className="px-2 py-2 rounded border border-[#2a2a32] bg-[#111114] text-center">
            <div className="text-[#f5c518] font-semibold">Quiz Engine</div>
            <div className="text-[#8f8fa3] text-[9px] mt-0.5">Gemini API</div>
          </div>
          <div className="px-2 py-2 rounded border border-[#2a2a32] bg-[#111114] text-center">
            <div className="text-[#f5c518] font-semibold">Voice Mock</div>
            <div className="text-[#8f8fa3] text-[9px] mt-0.5">STT + LLM</div>
          </div>
        </div>

        <div className="text-center text-[#00e5a0]/70 leading-none">│</div>

        {/* Bottom Row: Persistence & Admin */}
        <div className="flex items-center justify-center gap-2">
          <div className="px-2.5 py-1.5 rounded border border-[#2a2a32] bg-[#111114] text-[#c8c8d4]">
            MongoDB + Vector Store
          </div>
          <div className="px-2.5 py-1.5 rounded border border-[#2a2a32] bg-[#111114] text-[#c8c8d4]">
            Admin Monitoring
          </div>
        </div>
      </div>
    </div>
  );
}
