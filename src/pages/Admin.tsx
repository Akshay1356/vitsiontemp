import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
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
            <div className="min-h-screen bg-black flex items-center justify-center text-white px-4">
                <form onSubmit={handleLogin} className="bg-[#111] p-8 rounded-2xl border border-white/10 w-full max-w-sm space-y-6">
                    <h1 className="text-2xl font-bold text-center text-[#d1ab2e]">Admin Access</h1>
                    <div className="space-y-2">
                        <label className="text-gray-400 text-sm">Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full bg-black/50 border border-white/10 rounded p-3 text-white focus:border-[#d1ab2e] outline-none transition-colors"
                            placeholder="Username"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-gray-400 text-sm">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-black/50 border border-white/10 rounded p-3 text-white focus:border-[#d1ab2e] outline-none transition-colors"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    <Button type="submit" disabled={loginLoading} className="w-full bg-[#d1ab2e] text-black hover:bg-[#e2bd44] font-bold py-6">
                        {loginLoading ? 'LOGGING IN...' : 'LOGIN'}
                    </Button>
                </form>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white p-6 md:p-8 pt-24 relative">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-widest text-[#d1ab2e]">
                        Contact Inquiries
                    </h1>
                    <div className="flex items-center gap-3">
                        <Button
                            onClick={() => fetchMessages(token)}
                            disabled={loadingMessages}
                            variant="outline"
                            className="border-white/20 text-white hover:bg-white/10"
                        >
                            <RefreshCw size={16} className={`mr-2 ${loadingMessages ? 'animate-spin' : ''}`} />
                            Refresh
                        </Button>
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 bg-red-600/20 text-red-500 border border-red-600/50 rounded hover:bg-red-600 hover:text-white transition-colors text-xs font-bold tracking-wider"
                        >
                            LOGOUT
                        </button>
                    </div>
                </div>

                <div className="bg-[#141414] border border-white/10 rounded-xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-black/60 text-xs uppercase text-gray-400 font-bold">
                                <tr>
                                    <th className="p-4 border-b border-white/10">Date</th>
                                    <th className="p-4 border-b border-white/10">Name</th>
                                    <th className="p-4 border-b border-white/10">Email</th>
                                    <th className="p-4 border-b border-white/10">Message</th>
                                    <th className="p-4 border-b border-white/10 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm text-gray-300 divide-y divide-white/5">
                                {contactMessages.length > 0 ? (
                                    contactMessages.map((msg) => (
                                        <tr key={msg.id} className="hover:bg-white/5 transition-colors align-top">
                                            <td className="p-4 whitespace-nowrap text-gray-500">
                                                {msg.date ? new Date(msg.date).toLocaleString() : '-'}
                                            </td>
                                            <td className="p-4 font-medium text-white whitespace-nowrap">{msg.name}</td>
                                            <td className="p-4 whitespace-nowrap">
                                                <a href={`mailto:${msg.email}`} className="text-[#d1ab2e] hover:underline">
                                                    {msg.email}
                                                </a>
                                            </td>
                                            <td className="p-4 max-w-md whitespace-pre-wrap break-words">
                                                {msg.message}
                                            </td>
                                            <td className="p-4 text-right">
                                                <button
                                                    onClick={() => handleDeleteMessage(msg.id)}
                                                    className="p-2 bg-red-600/20 hover:bg-red-600 text-red-500 hover:text-white rounded transition-colors"
                                                    title="Delete message"
                                                >
                                                    <Trash size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="p-8 text-center text-gray-500">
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
