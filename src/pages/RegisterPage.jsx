

import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { validateRegister } from "../utils/validation";
import { useNavigate,Link } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const updated = { ...form, [e.target.name]: e.target.value };
    setForm(updated);
    setErrors(validateRegister(updated));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const err = validateRegister(form);
    if (Object.keys(err).length) return setErrors(err);

    try {
      await register(form);
      alert("Registered!");
      navigate("/login");
    } catch (e){
      alert(e.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-400 via-cyan-500 to-blue-600 p-4">
    <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
        <h2 className="text-3xl font-bold text-white text-center mb-8 drop-shadow-lg">Create Account</h2>
        
        <div className="space-y-5">
            <input 
                type="text" 
                placeholder='Enter Name...'               
                name="username"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/30 transition-all duration-300"
            />
            
            <input 
                type="text" 
                placeholder='Enter Email...' 
               
                name='email' 
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/30 transition-all duration-300"
            />
            
            <input 
                type="password" 
                placeholder='Password...' 
                 
                name='password' 
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/30 transition-all duration-300"
            />
          
            
            <Link 
                to="/login" 
                className="block text-center text-white/80 hover:text-white underline underline-offset-4 transition-colors duration-300 text-sm"
            >
                Already Have An Account?
            </Link>
            
            <button className="w-full py-3 rounded-xl bg-gradient-to-r from-white to-gray-100 text-blue-600 font-bold hover:from-blue-50 hover:to-white transform hover:scale-[1.02] transition-all duration-300 shadow-lg">
                Register
            </button>
        </div>
    </div>
</form>
  );
}