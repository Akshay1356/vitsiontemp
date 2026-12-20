import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { RefreshCw, Trash } from "lucide-react";

interface ContactMessage {
  id: string;
  date: string;
  name: string;
  email: string;
  message: string;
}

const TOKEN_KEY = "admin_auth_token";

const Admin = () => {
  const navigate = useNavigate();

  // Ensure user came from the double-click entry on /contact
  useEffect(() => {
    const isUnlocked = sessionStorage.getItem("admin_access_unlocked");
    if (!isUnlocked) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [token, setToken] = useState<string>(() => sessionStorage.getItem(TOKEN_KEY) || "");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const isAuthenticated = Boolean(token);

  const handleLogout = useCallback(() => {
    setToken("");
    setUsername("");
    setPassword("");
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem("admin_access_unlocked");
    navigate("/");
  }, [navigate]);

  const fetchMessages = useCallback(async (authToken: string) => {
    if (!authToken) return;
    setLoadingMessages(true);
    try {
      const res = await fetch("/api/contact", {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });
      if (res.status === 401) {
        setToken("");
        sessionStorage.removeItem(TOKEN_KEY);
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setContactMessages(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error("Error loading messages:", err);
    } finally {
      setLoadingMessages(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      fetchMessages(token);
    }
  }, [token, fetchMessages]);

  const handleDeleteMessage = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;
    try {
      const res = await fetch(`/api/contact?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.status === 401) {
        setToken("");
        sessionStorage.removeItem(TOKEN_KEY);
        return;
      }
      if (res.ok) {
        setContactMessages((prev) => prev.filter((msg) => msg.id !== id));
      } else {
        alert("Failed to delete message");
      }
    } catch (err) {
      console.error(err);
      alert("Error deleting message");
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (res.ok && data.success && data.token) {
        sessionStorage.setItem(TOKEN_KEY, data.token);
        setToken(data.token);
      } else {
        alert(data?.message || "Incorrect Username or Password");
      }
    } catch (err) {
      console.error(err);
      alert("Login error");
    } finally {
      setLoginLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-cinema-canvas flex items-center justify-center text-cinema-ink px-6 relative">
        <div className="fixed inset-0 film-grain-overlay pointer-events-none opacity-45" />
        <form onSubmit={handleLogin} className="relative z-10 w-full max-w-sm space-y-8">
          <div className="space-y-2 pb-4 border-b border-[var(--border-hairline)]">
            <div className="flex items-center gap-2">
              <span className="w-5 h-[1.5px] bg-cinema-violet" />
              <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
                VITSION PORTAL
              </span>
            </div>
            <h1 className="font-editorial-display italic font-black uppercase text-4xl text-cinema-ink">
              Admin Access
            </h1>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-cinema-gold">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="editorial-input-minimal"
              placeholder="Username"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-cinema-gold">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="editorial-input-minimal"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loginLoading}
            className="editorial-btn-primary w-full py-3.5 disabled:opacity-50"
          >
            {loginLoading ? "LOGGING IN..." : "LOGIN"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cinema-canvas text-cinema-ink p-6 md:p-14 pt-28 md:pt-36 relative">
      <div className="max-w-[1400px] mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pb-8 border-b border-[var(--border-hairline)]">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-5 h-[1.5px] bg-cinema-violet" />
              <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
                ADMIN CONSOLE
              </span>
            </div>
            <h1 className="font-editorial-display italic font-black uppercase text-5xl tracking-tight text-cinema-ink">
              Contact Inquiries
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => fetchMessages(token)}
              disabled={loadingMessages}
              className="editorial-btn-outline"
            >
              <RefreshCw size={14} className={loadingMessages ? "animate-spin" : ""} />
              <span>Refresh</span>
            </button>
            <button type="button" onClick={handleLogout} className="editorial-btn-primary">
              LOGOUT
            </button>
          </div>
        </div>

        <div className="border-y border-[var(--border-hairline)] overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="text-[10px] uppercase tracking-[0.24em] text-cinema-gold font-semibold border-b border-[var(--border-hairline)]">
              <tr>
                <th className="py-4 px-4">Date</th>
                <th className="py-4 px-4">Name</th>
                <th className="py-4 px-4">Email</th>
                <th className="py-4 px-4">Message</th>
                <th className="py-4 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm text-cinema-ink/85 divide-y divide-[var(--border-hairline)]">
              {contactMessages.length > 0 ? (
                contactMessages.map((msg) => (
                  <tr key={msg.id} className="hover:bg-cinema-purple/10 transition-colors align-top">
                    <td className="py-5 px-4 whitespace-nowrap text-xs text-cinema-muted">
                      {msg.date ? new Date(msg.date).toLocaleString() : "-"}
                    </td>
                    <td className="py-5 px-4 font-medium text-cinema-ink whitespace-nowrap">
                      {msg.name}
                    </td>
                    <td className="py-5 px-4 whitespace-nowrap">
                      <a
                        href={`mailto:${msg.email}`}
                        className="text-cinema-violet hover:text-cinema-gold hover:underline transition-colors"
                      >
                        {msg.email}
                      </a>
                    </td>
                    <td className="py-5 px-4 max-w-md whitespace-pre-wrap break-words font-light">
                      {msg.message}
                    </td>
                    <td className="py-5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(msg.id)}
                        className="p-2 border border-[var(--border-hairline)] hover:bg-cinema-purple hover:border-cinema-violet text-cinema-muted hover:text-cinema-ink transition-colors"
                        title="Delete message"
                      >
                        <Trash size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-cinema-muted">
                    {loadingMessages ? "Loading messages..." : "No messages found."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;
