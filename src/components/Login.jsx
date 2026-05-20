import { useState } from 'react';
import { supabase } from '../services/supabase';

export default function Login() {
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { email, password } = Object.fromEntries(new FormData(e.target));
    
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) alert(error.message);
    else window.location.reload(); // Redirect to Dashboard
    setLoading(false);
  };

  return (
    <form onSubmit={handleLogin} className="p-8 bg-white shadow-xl rounded-2xl">
      <input name="email" type="email" placeholder="Email" className="border p-2 w-full mb-4" />
      <input name="password" type="password" placeholder="Password" className="border p-2 w-full mb-4" />
      <button disabled={loading} className="bg-blue-600 text-white w-full py-2">Sign In</button>
    </form>
  );
}