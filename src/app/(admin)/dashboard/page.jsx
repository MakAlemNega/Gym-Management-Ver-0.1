export default function AdminDashboard() {
  // Hardcoded mock data for Phase 1
  const mockMembers = [
    {
      id: 1,
      name: "Yonas Alemu",
      status: "Active",
      pack: "Monthly",
      end: "June 30",
    },
    {
      id: 2,
      name: "Selamawit Kebede",
      status: "Expired",
      pack: "3-Month",
      end: "June 12",
    },
    {
      id: 3,
      name: "Dawit Tesfaye",
      status: "Active",
      pack: "Monthly",
      end: "July 05",
    },
  ];

  return (
    <div>
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Reception Dashboard
        </h1>
        <button className="bg-emerald-500 text-white px-4 py-2 rounded-lg font-semibold shadow hover:bg-emerald-600 transition">
          Scan QR Code
        </button>
      </header>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm text-slate-500 font-medium">Active Members</p>
          <p className="text-3xl font-bold text-slate-800">142</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm text-slate-500 font-medium">Checked In Today</p>
          <p className="text-3xl font-bold text-emerald-600">38</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm text-slate-500 font-medium">
            Expired This Week
          </p>
          <p className="text-3xl font-bold text-rose-600">7</p>
        </div>
      </div>

      {/* Members Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-sm font-semibold">
              <th className="p-4">Member Name</th>
              <th className="p-4">Package</th>
              <th className="p-4">Expiry Date</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {mockMembers.map((member) => (
              <tr key={member.id} className="hover:bg-slate-50/70 transition">
                <td className="p-4 font-medium">{member.name}</td>
                <td className="p-4 text-sm text-slate-500">{member.pack}</td>
                <td className="p-4 text-sm">{member.end}</td>
                <td className="p-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      member.status === "Active"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {member.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
