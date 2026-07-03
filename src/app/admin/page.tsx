'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { getSupabase } from '@/lib/supabase';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import toast from 'react-hot-toast';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetMode, setResetMode] = useState(false);
  const { signIn } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);
    const { error } = await signIn(email, password);
    
    if (error) {
      toast.error(error);
    } else {
      toast.success('Welcome back!');
      router.push('/admin/dashboard');
    }
    setLoading(false);
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }

    setLoading(true);
    const supabase = getSupabase();
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${siteUrl}/admin/update-password`,
    });

    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Password reset email sent! Check your inbox.');
      setResetMode(false);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-charcoal-900 px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="flex flex-col items-center gap-1 mb-4">
            <span className="font-heading text-3xl font-bold text-white tracking-wider">V Creations</span>
            <span className="font-body text-xs font-semibold tracking-[3px] text-gold-500 uppercase">Admin Panel</span>
          </div>
          <h1 className="font-heading text-2xl font-bold text-white mt-6">
            {resetMode ? 'Reset Password' : 'Admin Login'}
          </h1>
          <p className="text-charcoal-400 text-sm mt-2">
            {resetMode ? 'Enter your email to receive a reset link' : 'Sign in to manage your website'}
          </p>
        </div>

        {resetMode ? (
          <form onSubmit={handlePasswordReset} className="space-y-5">
            <Input
              label="Email"
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button type="submit" loading={loading} className="w-full justify-center">
              Send Reset Link
            </Button>
            <button
              type="button"
              onClick={() => setResetMode(false)}
              className="w-full text-center text-sm text-charcoal-400 hover:text-gold-500 transition-colors"
            >
              ← Back to Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email"
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button type="submit" loading={loading} className="w-full justify-center">
              Sign In
            </Button>
            <button
              type="button"
              onClick={() => setResetMode(true)}
              className="w-full text-center text-sm text-charcoal-400 hover:text-gold-500 transition-colors"
            >
              Forgot Password?
            </button>
          </form>
        )}

        <p className="text-center text-xs text-charcoal-500 mt-8">
          Only authorized administrators can access this area.
        </p>
      </div>
    </div>
  );
}
