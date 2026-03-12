import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

// 1. Define the validation schema using Zod
const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState<string | null>(null);
  const { login } = useAuth();
  
  const from = location.state?.from?.pathname || "/dashboard";

  // 2. Initialize React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  // 3. Handle form submission
  const onSubmit = async (data: LoginFormValues) => {
    setServerError(null);
    try {
      await login({ email: data.email, password: data.password });
      
      // 4. Redirect after successful login
      navigate(from, { replace: true });
    } catch (error: any) {
      setServerError(error.message || 'Failed to login. Please try again.');
    }
  };

  const fillDemoCredentials = () => {
    // @ts-ignore - bypassing strict hook form types for demo
    document.getElementById('email')?.setAttribute('value', 'demo@bankapp.com');
    // @ts-ignore
    document.getElementById('password')?.setAttribute('value', 'Demo123!');
    
    // Actually set the form values
    const emailInput = document.getElementById('email') as HTMLInputElement;
    const passwordInput = document.getElementById('password') as HTMLInputElement;
    if (emailInput && passwordInput) {
      emailInput.value = 'demo@bankapp.com';
      passwordInput.value = 'Demo123!';
      // Trigger change events so React Hook Form picks it up if needed, 
      // though we are using uncontrolled inputs with register.
      emailInput.dispatchEvent(new Event('input', { bubbles: true }));
      passwordInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 xl:px-24">
        <div className="w-full max-w-sm mx-auto">
          <div className="mb-10">
            <Link to="/" className="flex items-center gap-2 mb-12 inline-flex">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl leading-none">N</span>
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">NexusBank</span>
            </Link>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Welcome back</h1>
            <p className="text-slate-500">Enter your details to access your account.</p>
          </div>

          {serverError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-red-600">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-sm font-medium">{serverError}</p>
            </div>
          )}

          <div className="mb-6 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
            <p className="text-sm font-bold text-indigo-900 mb-2">Demo Credentials</p>
            <div className="flex flex-col gap-1 mb-3">
              <p className="text-sm text-indigo-800 flex justify-between">
                <span className="opacity-70">Email:</span> 
                <span className="font-mono font-semibold select-all">demo@bankapp.com</span>
              </p>
              <p className="text-sm text-indigo-800 flex justify-between">
                <span className="opacity-70">Password:</span> 
                <span className="font-mono font-semibold select-all">Demo123!</span>
              </p>
            </div>
            <button 
              type="button" 
              onClick={fillDemoCredentials}
              className="w-full py-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Auto-fill Credentials
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="email">
                Email address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className={`block w-full pl-10 pr-3 py-2.5 border ${
                    errors.email ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-slate-200 focus:ring-indigo-600 focus:border-indigo-600'
                  } rounded-xl text-sm transition-colors bg-slate-50 focus:bg-white outline-none`}
                  {...register('email')}
                />
              </div>
              {errors.email && <p className="mt-1.5 text-sm text-red-600">{errors.email.message}</p>}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-medium text-slate-700" htmlFor="password">
                  Password
                </label>
                <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 transition-colors">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className={`block w-full pl-10 pr-3 py-2.5 border ${
                    errors.password ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-slate-200 focus:ring-indigo-600 focus:border-indigo-600'
                  } rounded-xl text-sm transition-colors bg-slate-50 focus:bg-white outline-none`}
                  {...register('password')}
                />
              </div>
              {errors.password && <p className="mt-1.5 text-sm text-red-600">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-600">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
              Create an account
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Branding/Image */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/dark-abstract/1920/1080?blur=4')] opacity-30 mix-blend-overlay bg-cover bg-center"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="relative z-10 max-w-md text-center px-8">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-4">Manage your finances with confidence.</h2>
            <p className="text-indigo-100 text-lg leading-relaxed">
              Join millions of users who trust NexusBank for their daily banking, international transfers, and smart savings.
            </p>
            
            <div className="mt-8 flex items-center justify-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img key={i} className="w-10 h-10 rounded-full border-2 border-slate-800" src={`https://i.pravatar.cc/150?img=${i + 20}`} alt="User" referrerPolicy="no-referrer" />
                ))}
              </div>
              <div className="text-left">
                <div className="flex text-amber-400 text-sm">★★★★★</div>
                <p className="text-white text-xs font-medium mt-0.5">from 2,000+ reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
