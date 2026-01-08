import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        toast({ title: 'Signup successful!', description: 'You can now log in.' });
        navigate('/login');
      } else {
        toast({ title: 'Signup failed', description: data.message || 'Please try again.' });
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
        <h2 className="text-3xl font-bold text-center text-white mb-4">Sign Up</h2>
        <div>
          <Label htmlFor="name" className="text-white">Name</Label>
          <Input id="name" name="name" value={form.name} onChange={handleChange} required className="mt-1" />
        </div>
        <div>
          <Label htmlFor="email" className="text-white">Email</Label>
          <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} required className="mt-1" />
        </div>
        <div>
          <Label htmlFor="password" className="text-white">Password</Label>
          <Input id="password" name="password" type="password" value={form.password} onChange={handleChange} required className="mt-1" />
        </div>
        <div>
          <Label htmlFor="role" className="text-white">Sign Up As</Label>
          <select
            id="role"
            name="role"
            value={form.role}
            onChange={handleChange}
            className="mt-1 w-full rounded border border-border bg-background text-white p-2"
            required
          >
            <option value="user">Victim's Relation</option>
            <option value="admin">Admin / Policeman</option>
          </select>
        </div>
        <Button type="submit" className="w-full btn-hero text-lg py-3" disabled={loading}>
          {loading ? 'Signing up...' : 'Sign Up'}
        </Button>
        <div className="text-center text-white">
          Already have an account? <a href="/login" className="text-primary-glow underline">Log in</a>
        </div>
      </form>
    </div>
  );
};

export default Signup; 