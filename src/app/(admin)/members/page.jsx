export default function MemberPortal() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm bg-slate-800 rounded-2xl p-6 border border-slate-700 text-center shadow-2xl">
        <div className="w-20 h-20 bg-slate-700 rounded-full mx-auto mb-4 border-2 border-emerald-400 flex items-center justify-center font-bold text-2xl text-emerald-400">
          YA
        </div>
        <h1 className="text-2xl font-bold">Yonas Alemu</h1>
        <p className="text-sm text-slate-400 mt-1">ID: #9402</p>

        {/* Mock QR Code Box */}
        <div className="bg-white p-4 rounded-xl my-6 inline-block shadow-inner">
          <div className="w-48 h-48 bg-slate-200 border-4 border-dashed border-slate-400 flex items-center justify-center text-slate-500 font-semibold text-sm">
            [ Mock QR Code Box ]
          </div>
        </div>

        {/* Status Indicators */}
        <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 flex justify-between items-center text-left">
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">
              Status
            </p>
            <p className="text-emerald-400 font-semibold text-sm">
              18 Days Remaining
            </p>
          </div>
          <a
            href="/renew"
            className="bg-emerald-500 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-xs hover:bg-emerald-400 transition"
          >
            Renew
          </a>
        </div>
      </div>
    </div>
  );
}
