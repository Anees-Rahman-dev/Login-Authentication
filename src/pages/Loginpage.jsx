

import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate,Link} from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await login(form);
      navigate("/dashboard");
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <>
    <form onSubmit={handleSubmit} className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-400 via-cyan-500 to-blue-600 p-4">
                <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
                    <h2 className="text-3xl font-bold text-white text-center mb-8 drop-shadow-lg">Login</h2>

                    <div className="space-y-6">
                        <input
                            type="text"
                            placeholder='Email'
                            name='email'
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/30 transition-all duration-300"
                        />

                        <input
                            type="password"
                            placeholder='Password'
                            name='password'
                            onChange={(e) => setForm({ ...form, password: e.target.value })} 
                            className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/30 transition-all duration-300"
                        />

                        <button className="w-full py-3 rounded-xl bg-gradient-to-r from-white to-gray-100 text-purple-600 font-bold hover:from-purple-100 hover:to-white transform hover:scale-[1.02] transition-all duration-300 shadow-lg">
                            Login
                        </button>
                    </div>

                    <Link
                        to="/register"
                        className="block text-center mt-6 text-white/80 hover:text-white underline underline-offset-4 transition-colors duration-300"
                    >
                        Don't Have An Account?
                    </Link>
                </div>
            </form>
    
    </>
    
  );
}