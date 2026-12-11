import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { RefreshCw, Trash } from "lucide-react";

interface ContactMessage {
    id: string;
    date: string;
    name: string;
    email: string;
    message: string;
}

const TOKEN_KEY = 'admin_auth_token';

const Admin = () => {
    const navigate = useNavigate();

    // Ensure user came from the double-click entry on /contact
    useEffect(() => {
        const isUnlocked = sessionStorage.getItem('admin_access_unlocked');
        if (!isUnlocked) {
            navigate('/', { replace: true });
        }
    }, [navigate]);

    const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const [token, setToken] = useState<string>(() => sessionStorage.getItem(TOKEN_KEY) || '');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loginLoading, setLoginLoading] = useState(false);

    const isAuthenticated = Boolean(token);

    const handleLogout = useCallback(() => {
        setToken('');
        setUsername('');
        setPassword('');
        sessionStorage.removeItem(TOKEN_KEY);
        sessionStorage.removeItem('admin_access_unlocked');
        navigate('/');
    }, [navigate]);

    const fetchMessages = useCallback(async (authToken: string) => {
        if (!authToken) return;
        setLoadingMessages(true);
        try {
            const res = await fetch('/api/contact', {
                headers: {
                    Authorization: `Bearer ${authToken}`,
                },
            });
            if (res.status === 401) {
                setToken('');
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
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (res.status === 401) {
                setToken('');
                sessionStorage.removeItem(TOKEN_KEY);
                return;
            }
            if (res.ok) {
                setContactMessages(prev => prev.filter(msg => msg.id !== id));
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
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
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
            <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center text-[#F2EEE8] px-4">
                <form onSubmit={handleLogin} className="bg-[#141414] p-8 border border-[var(--border-hairline)] w-full max-w-sm space-y-6">
                    <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                            <span className="w-4 h-[2px] bg-[#B92A2A]" />
                            <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#B5AFA6]">
                                VITSION PORTAL
                            </span>
                        </div>
                        <h1 className="font-editorial-serif text-2xl font-semibold text-[#F2EEE8]">
                            Admin Access
                        </h1>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B5AFA6]">
                            Username
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="editorial-input"
                            placeholder="Username"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B5AFA6]">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="editorial-input"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loginLoading}
                        className="editorial-btn-primary w-full py-3.5 disabled:opacity-50"
                    >
                        {loginLoading ? 'LOGGING IN...' : 'LOGIN'}
                    </button>
                </form>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0A0A0A] text-[#F2EEE8] p-6 md:p-10 pt-28 md:pt-32 relative">
            <div className="max-w-[1360px] mx-auto">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-8 border-b border-[var(--border-hairline)]">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="w-4 h-[2px] bg-[#B92A2A]" />
                            <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#B5AFA6]">
                                ADMIN CONSOLE
                            </span>
                        </div>
                        <h1 className="font-editorial-display italic font-black uppercase text-4xl tracking-tight text-[#F2EEE8]">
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
                            <RefreshCw size={14} className={loadingMessages ? 'animate-spin' : ''} />
                            <span>Refresh</span>
                        </button>
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="editorial-btn-primary"
                        >
                            LOGOUT
                        </button>
                    </div>
                </div>

                <div className="bg-[#141414] border border-[var(--border-hairline)] overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-[#0A0A0A] text-[10px] uppercase tracking-[0.2em] text-[#B5AFA6] font-semibold">
                                <tr>
                                    <th className="p-4 border-b border-[var(--border-hairline)]">Date</th>
                                    <th className="p-4 border-b border-[var(--border-hairline)]">Name</th>
                                    <th className="p-4 border-b border-[var(--border-hairline)]">Email</th>
                                    <th className="p-4 border-b border-[var(--border-hairline)]">Message</th>
                                    <th className="p-4 border-b border-[var(--border-hairline)] text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm text-[#F2EEE8]/85 divide-y divide-[var(--border-hairline)]">
                                {contactMessages.length > 0 ? (
                                    contactMessages.map((msg) => (
                                        <tr key={msg.id} className="hover:bg-white/[0.02] transition-colors align-top">
                                            <td className="p-4 whitespace-nowrap text-xs text-[#B5AFA6]">
                                                {msg.date ? new Date(msg.date).toLocaleString() : '-'}
                                            </td>
                                            <td className="p-4 font-medium text-[#F2EEE8] whitespace-nowrap">{msg.name}</td>
                                            <td className="p-4 whitespace-nowrap">
                                                <a href={`mailto:${msg.email}`} className="text-[#B92A2A] hover:underline">
                                                    {msg.email}
                                                </a>
                                            </td>
                                            <td className="p-4 max-w-md whitespace-pre-wrap break-words font-light">
                                                {msg.message}
                                            </td>
                                            <td className="p-4 text-right">
                                                <button
                                                    type="button"
                                                    onClick={() => handleDeleteMessage(msg.id)}
                                                    className="p-2 bg-[#0A0A0A] border border-[var(--border-hairline)] hover:bg-[#B92A2A] hover:border-[#B92A2A] text-[#B5AFA6] hover:text-[#F2EEE8] transition-colors"
                                                    title="Delete message"
                                                >
                                                    <Trash size={14} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="p-8 text-center text-[#B5AFA6]">
                                            {loadingMessages ? 'Loading messages...' : 'No messages found.'}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;
