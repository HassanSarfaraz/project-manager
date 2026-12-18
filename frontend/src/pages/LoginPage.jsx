import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import client from '../api/client';
import Button from '../components/ui/Button';
import { Input } from '../components/ui/FormControls';
import AuthShell from '../components/auth/AuthShell';
import { useAuthStore } from '../store/authStore';

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [form, setForm] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);
  const [wakingServer, setWakingServer] = useState(false);

  useEffect(() => {
    client.get('/api/health').catch(() => {});
  }, []);

  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setWakingServer(false);
    const slowTimer = window.setTimeout(() => setWakingServer(true), 2500);
    try {
      const { data } = await client.post('/api/auth/login', form);
      login(data.user, data.access_token);
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Unable to log in');
    } finally {
      window.clearTimeout(slowTimer);
      setSubmitting(false);
      setWakingServer(false);
    }
  };

  return (
    <AuthShell>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-blue-600">Welcome back</p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Sign in to your account</h2>
        </div>
        <Input className="px-3 py-3" name="email" type="email" placeholder="Email" value={form.email} onChange={updateField} required />
        <Input className="px-3 py-3" name="password" type="password" placeholder="Password" value={form.password} onChange={updateField} required />
        <Button className="w-full py-3" type="submit" loading={submitting}>
          {submitting ? 'Signing in…' : 'Log in'}
        </Button>
        {wakingServer && (
          <p className="text-center text-xs text-slate-500">
            Waking up server &amp; database, almost ready…
          </p>
        )}
        <p className="text-center text-sm text-slate-500">
          No account? <Link className="font-medium text-blue-600 hover:text-blue-700" to="/register">Register</Link>
        </p>
      </form>
    </AuthShell>
  );
}
