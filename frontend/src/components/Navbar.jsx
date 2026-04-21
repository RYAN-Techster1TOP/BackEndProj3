function Navbar({ setPage, handleLogout, isLoggedIn }) {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between">
        
        {/* Logo/Title */}
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => setPage(isLoggedIn ? "idcard" : "login")}
        >
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-200">
            <span className="text-white font-bold text-sm">ID</span>
          </div>
          <h1 className="text-xl font-black text-slate-800 tracking-tight">
            Identifi<span className="text-emerald-600">.</span>
          </h1>
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-4 mt-2 sm:mt-0">

          {!isLoggedIn && (
            <>
              <button
                onClick={() => setPage("register")}
                className="text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors duration-200 px-2"
              >
                Register
              </button>

              <button
                onClick={() => setPage("login")}
                className="px-5 py-2 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 shadow-md transition-all active:scale-95"
              >
                Login
              </button>
            </>
          )}

          {isLoggedIn && (
            <>
              <button
                onClick={() => setPage("idcard")}
                className="px-5 py-2 bg-emerald-50 text-emerald-700 text-sm font-bold rounded-xl hover:bg-emerald-100 transition-all border border-emerald-100"
              >
                My ID Card
              </button>

              <button
                onClick={handleLogout}
                className="group flex items-center gap-2 px-4 py-2 text-sm font-bold text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
              >
                <span>Logout</span>
                <svg 
                  className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;