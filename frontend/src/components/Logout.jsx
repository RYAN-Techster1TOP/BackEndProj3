import API from "../api";

function Logout({ setPage }) {
  const handleLogout = async () => {
    try {
      await API.get("/api/auth/logout");
      alert("Logout Success");
      setPage("login");
    } catch (err) {
      alert("Logout Failed");
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
    >
      Logout
    </button>
  );
}

export default Logout;