import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthContext } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { login } = useAuthContext();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        toast({ title: 'Login successful!', description: 'Welcome back!' });
        
        // Use the login function from auth context
        login(data.token, data.user);
        
        // Redirect based on role
        if (data.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        toast({ title: 'Login failed', description: data.message || 'Please try again.' });
      }
    } catch (err) {
      toast({ title: 'Error', description: 'Server error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero">
      <form onSubmit={handleSubmit} className="bg-card/90 p-8 rounded-lg shadow-lg w-full max-w-md space-y-6">
        <h2 className="text-3xl font-bold text-center text-white mb-4">Log In</h2>
        <div>
          <Label htmlFor="email" className="text-white">Email</Label>
          <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} required className="mt-1" />
        </div>
        <div>
          <Label htmlFor="password" className="text-white">Password</Label>
          <Input id="password" name="password" type="password" value={form.password} onChange={handleChange} required className="mt-1" />
        </div>
        <Button type="submit" className="w-full btn-hero text-lg py-3" disabled={loading}>
          {loading ? 'Logging in...' : 'Log In'}
        </Button>
        <div className="text-center text-white">
          Don't have an account? <a href="/signup" className="text-primary-glow underline">Sign up</a>
        </div>
      </form>
    </div>
  );
};

export default Login; 