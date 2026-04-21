import { useState } from "react";
import Navbar from "./components/Navbar";
import Register from "./components/Register";
import Login from "./components/Login";
import IDCard from "./components/IDCard";
import API from "./api.js";

function App() {
  const [page, setPage] = useState("register");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogout = async () => {
    try {
      await API.get("/api/auth/logout");
      alert("Logout successful");
      setIsLoggedIn(false);
      setPage("login");
    } catch {
      alert("Error logging out");
    }
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 relative overflow-hidden">
      
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-emerald-50/50 via-transparent to-transparent -z-10" />

      <Navbar 
        setPage={setPage} 
        handleLogout={handleLogout} 
        isLoggedIn={isLoggedIn}
      />

      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="transition-all duration-500 ease-in-out">
          {/* Pages */}
          {page === "register" && <Register />}
          
          {page === "login" && (
            <Login setIsLoggedIn={setIsLoggedIn} setPage={setPage} />
          )}
          
          {page === "idcard" && isLoggedIn ? (
            <IDCard />
          ) : (
            page === "idcard" && !isLoggedIn && (
              <div className="text-center mt-20">
                <p className="text-slate-400 font-medium">Please login to view your ID Card.</p>
                <button 
                  onClick={() => setPage("login")}
                  className="mt-4 text-emerald-600 font-bold hover:underline"
                >
                  Go to Login
                </button>
              </div>
            )
          )}
        </div>
      </main>

      {/* Subtle Footer info */}
      <footer className="fixed bottom-4 w-full text-center pointer-events-none">
        <p className="text-[10px] text-slate-300 uppercase tracking-[0.2em] font-bold">
          Secure Identity Management System
        </p>
      </footer>
      
    </div>
  );
}

export default App;