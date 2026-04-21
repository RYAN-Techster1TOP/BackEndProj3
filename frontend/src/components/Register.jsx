import { useState } from "react";
import API from "../api";

function Register() {
  const [form, setForm] = useState({});
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    setPhoto(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const submit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", form.name);
    data.append("email", form.email);
    data.append("password", form.password);
    data.append("photo", photo);

    try {
      await API.post("/api/auth/register", data);
      alert("Registered Successfully");
    } catch (err) {
      alert("Error during registration");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center mt-10 px-4 pb-12">
      <form
        onSubmit={submit}
        className="w-full max-w-lg bg-white p-8 rounded-[2rem] shadow-2xl border border-gray-100"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">
            Create Profile
          </h2>
          <p className="text-slate-500 text-sm mt-2">Join the network and get your digital ID</p>
        </div>

        <div className="space-y-4">
          {/* Name Field */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em] mb-1 ml-1">
              Full Name
            </label>
            <input
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all shadow-sm"
              placeholder="John Doe"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em] mb-1 ml-1">
              Work Email
            </label>
            <input
              type="email"
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all shadow-sm"
              placeholder="john@company.com"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em] mb-1 ml-1">
              Password
            </label>
            <input
              type="password"
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all shadow-sm"
              placeholder="••••••••"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          {/* 🔥 Professional File Upload */}
          <div className="pt-2">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em] mb-2 ml-1">
              Profile Identification Photo
            </label>
            <label className="group flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-200 rounded-2xl cursor-pointer hover:border-emerald-400 hover:bg-emerald-50 transition-all duration-300">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                {preview ? (
                  <img src={preview} alt="preview" className="h-20 w-20 object-cover rounded-full border-2 border-emerald-500 p-0.5" />
                ) : (
                  <>
                    <svg className="w-8 h-8 mb-2 text-slate-400 group-hover:text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-xs text-slate-500 group-hover:text-emerald-600 font-medium">Click to upload JPG/PNG</p>
                  </>
                )}
              </div>
              <input type="file" className="hidden" onChange={handlePhotoChange} />
            </label>
          </div>

          {/* Submit Button */}
          <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-100 transition-all transform active:scale-[0.99] mt-4 uppercase tracking-widest text-xs">
            Finalize Registration
          </button>
        </div>
      </form>
    </div>
  );
}

export default Register;