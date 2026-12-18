import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import client from '../api/client';
import AuthShell from '../components/auth/AuthShell';
import Button from '../components/ui/Button';
import { Input } from '../components/ui/FormControls';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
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
      await client.post('/api/auth/register', form);
      toast.success('Account created. Please log in.');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Unable to register');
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
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-blue-600">Get started</p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Create account</h2>
          <p className="mt-1 text-sm text-slate-500">Start managing your projects</p>
        </div>
        <Input className="px-3 py-3" name="name" placeholder="Name" value={form.name} onChange={updateField} required />
        <Input className="px-3 py-3" name="email" type="email" placeholder="Email" value={form.email} onChange={updateField} required />
        <Input className="px-3 py-3" name="password" type="password" minLength="8" placeholder="Password (8+ characters)" value={form.password} onChange={updateField} required />
        <Button className="w-full py-3" type="submit" loading={submitting}>
          {submitting ? 'Creating account…' : 'Register'}
        </Button>
        {wakingServer && (
          <p className="text-center text-xs text-slate-500">
            Waking up server &amp; database, almost ready…
          </p>
        )}
        <p className="text-center text-sm text-slate-500">
          Already registered? <Link className="font-medium text-blue-600 hover:text-blue-700" to="/login">Log in</Link>
        </p>
      </form>
    </AuthShell>
  );
}
