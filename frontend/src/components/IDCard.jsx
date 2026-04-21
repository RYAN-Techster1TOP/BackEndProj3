import { useEffect, useState } from "react";
import API from "../api";

function IDCard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    API.get("/api/auth/idcard")
      .then((res) => setUser(res.data))
      .catch(() => alert("Login first"));
  }, []);

  if (!user) return <h3 className="text-center mt-10 text-emerald-700 animate-pulse">Loading Identity...</h3>;

  return (
    <div className="flex justify-center mt-10 font-sans">
      <div className="w-80 bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 relative">
        
        {/* Top Decorative Banner */}
        <div className="h-24 bg-gradient-to-br from-emerald-600 to-teal-800 relative">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          <div className="absolute top-4 w-full text-center">
            <h2 className="text-white text-xs font-black tracking-[0.2em] uppercase opacity-90">
              Corporate Identification
            </h2>
          </div>
        </div>

        {/* Profile Image Section */}
        <div className="relative -mt-12 flex justify-center">
          <div className="p-1 bg-white rounded-2xl shadow-lg">
            {user.photo ? (
              <img
                src={user.photo}
                alt="profile"
                className="w-28 h-28 object-cover rounded-xl border border-gray-100"
              />
            ) : (
              <div className="w-28 h-28 bg-emerald-50 rounded-xl flex items-center justify-center border border-emerald-100">
                <span className="text-emerald-300 text-3xl font-bold">
                  {user.name?.charAt(0)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Identity Details */}
        <div className="px-6 pt-4 pb-8 text-center">
          <h3 className="text-xl font-bold text-slate-800 tracking-tight">
            {user.name}
          </h3>
          <p className="text-emerald-600 text-sm font-medium mb-4 uppercase tracking-widest">
            {user.role || "Authorized Personnel"}
          </p>
          
          <div className="space-y-2 pt-4 border-t border-gray-50">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase text-gray-400 font-semibold tracking-tighter">Email Address</span>
              <span className="text-sm text-slate-600 truncate">{user.email}</span>
            </div>
          </div>
        </div>

        {/* Footer with Security Detail */}
        <div className="bg-slate-50 border-t border-gray-100 px-6 py-3 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-[8px] uppercase text-gray-400 font-bold">ID Status</span>
            <span className="text-[10px] font-bold text-emerald-600 uppercase italic">Verified</span>
          </div>
          <div className="h-6 w-6 bg-emerald-100 rounded-full flex items-center justify-center">
            <div className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IDCard;