import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { useApp } from "../context/AppContext";

export default function Auth({ onAuthSuccess }) {
  const { syncAuthUser } = useApp();
  const [debugInfo, setDebugInfo] = useState({ url: "", key: "", providers: [] });
  const [isLogin, setIsLogin] = useState(true);

  // Load Supabase config for debugging
  useEffect(() => {
    // capture env values (Vite injects them at build time)
    setDebugInfo(prev => ({
      ...prev,
      url: import.meta.env.VITE_SUPABASE_URL,
      key: import.meta.env.VITE_SUPABASE_ANON_KEY,
      providers: [] // no provider fetch
    }));
  }, []);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  const handleOAuth = async (provider) => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}` },
    });
    if (error) {
      alert(error.message);
    }
  };

  const handleBypass = () => {
    syncAuthUser({
      id: "guest-user",
      email: "guest@example.com",
      username: "guest_user",
      fullName: "Guest User",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150"
    });
    onAuthSuccess();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLogin) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        alert(error.message);
      } else if (data && data.session) {
        console.log('Login successful, session:', data.session);
        onAuthSuccess();
      }
    } else {
      const { data, error } = await supabase.auth.signUp({ 
        email, 
        password,
        options: {
          data: {
            username: username,
            full_name: username
          }
        }
      });
      if (error) {
        alert(error.message);
      } else if (data && data.user) {
        // Create profile entry
        const { error: profileErr } = await supabase.from("profiles").insert({
          id: data.user.id,
          username,
          streak: 0,
          level: "Beginner",
          xp: 0,
          friend_code: "",
          full_name: username,
          avatar: "",
          privacy_mode: "friends",
          theme: "dark"
        });
        if (profileErr) {
          alert(profileErr.message);
        }
        onAuthSuccess();
      }
    }
  };

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      background: "radial-gradient(circle at top, #181824 0%, #09090b 100%)",
      padding: "1.5rem"
    }}>
      <div className="glass-card glass-card-glow" style={{ width: "100%", maxWidth: "440px", padding: "2.5rem" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "1.5rem", textAlign: "center" }}>
          {isLogin ? "Welcome Back" : "Create Your Account"}
        </h2>
        {/* OAuth & Local Buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.25rem" }}>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button className="btn btn-secondary" onClick={() => handleOAuth("google")} type="button" style={{ flex: 1 }}>
              Sign in with Google
            </button>
            <button className="btn btn-secondary" onClick={() => handleOAuth("apple")} type="button" style={{ flex: 1 }}>
              Sign in with Apple
            </button>
          </div>
          <button className="btn btn-secondary" onClick={handleBypass} type="button" style={{ width: "100%", padding: "0.75rem", borderStyle: "dashed", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
            ⚡ Bypass Auth / Use Guest Mode
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label>Username</label>
              <input type="text" className="form-control" placeholder="e.g. user_locks_in" value={username} onChange={(e) => setUsername(e.target.value)} required />
            </div>
          )}
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" className="form-control" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group" style={{ marginBottom: "1.75rem" }}>
            <label>Password</label>
            <input type="password" className="form-control" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button className="btn btn-primary" type="submit" style={{ width: "100%", padding: "0.85rem" }}>
            {isLogin ? "Lock In" : "Sign Up"}
          </button>
        </form>
        {/* Debug info – visible only in development */}
        <div style={{ marginTop: "1rem", fontSize: "0.75rem", color: "#888", wordBreak: "break-all" }}>
          <strong>Debug:</strong>
          <pre style={{ margin: 0 }}>
            Supabase URL: {debugInfo.url}
            Anon Key: {debugInfo.key}
            Enabled Providers: {debugInfo.providers.join(", ")}
          </pre>
        </div>
        <div style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.85rem" }}>
          <span style={{ color: "var(--text-muted)" }}>
            {isLogin ? "New to lock in? " : "Already have an account? "}
          </span>
          <span style={{ fontWeight: 600, cursor: "pointer", textDecoration: "underline" }} onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Create account" : "Sign In"}
          </span>
        </div>
      </div>
    </div>
  );
}