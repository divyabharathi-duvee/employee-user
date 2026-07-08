import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { employeePortalAPI } from '../../services/employeePortalAPI';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { email } from '../../utils/validation';
import { User, Lock, Mail, Phone, AlertCircle, Eye, EyeOff } from 'lucide-react';
import empBg from '../../assets/Image/emp bg.jpeg';

export const EmployeeLogin = () => {
  const navigate = useNavigate();

  const [loginMethod, setLoginMethod] = useState<'EMAIL' | 'PHONE' | null>(null);
  const [formData, setFormData] = useState({
    loginValue: '',
    password: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleMethodChange = (method: 'EMAIL' | 'PHONE' | null) => {
    setLoginMethod(method);
    setFormData({ loginValue: '', password: '' });
    setErrors({});
    setGeneralError('');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    setGeneralError('');
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.loginValue) {
      newErrors.loginValue = loginMethod === 'EMAIL' ? 'Email is required' : 'Phone number is required';
    } else if (loginMethod === 'EMAIL' && !email(formData.loginValue)) {
      newErrors.loginValue = 'Invalid email address';
    } else if (loginMethod === 'PHONE' && !/^\d{10}$/.test(formData.loginValue)) {
      newErrors.loginValue = 'Invalid phone number';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    setGeneralError('');

    const payload = {
      loginValue: formData.loginValue,
      password: formData.password,
      loginMethod: loginMethod, // "EMAIL" or "PHONE"
    };

    console.log('Login Payload:', payload);

    // try {
    //   await employeePortalAPI.login(payload.loginValue, payload.password, payload.loginMethod);
    //   navigate('/dashboard');
    // } catch (error: any) {
    //   const errorMsg = error.response?.data?.message || 'Login failed. Please try again.';
    //   setGeneralError(errorMsg);

    //   if (error.response?.data?.needsSetup) {
    //     setTimeout(() => {
    //       navigate('/setup');
    //     }, 2000);
    //   }
    // } finally {
    //   setLoading(false);
    // }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 lg:p-8 bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="w-full max-w-md">
          {/* Header */}

          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
              <User className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">EmployMe</h1>
            <p className="text-gray-600">Access your employment records securely</p>
          </div>

          {/* Login Method Toggle */}
          {!loginMethod && (
            <div className="grid grid-rows-2 gap-3 mb-6">
              <button
                type="button"
                onClick={() => handleMethodChange('EMAIL')}
                className="flex items-center justify-center gap-2 py-2.5 rounded-lg border font-medium transition-colors border-[#0284C7] text-[#0284C7] hover:bg-blue-50"
              >
                <Mail className="w-4 h-4" />
                Sign in with Email
              </button>

              <button
                type="button"
                onClick={() => handleMethodChange('PHONE')}
                className="flex items-center justify-center gap-2 py-2.5 rounded-lg border font-medium transition-colors border-[#0284C7] text-[#0284C7] hover:bg-blue-50"
              >
                <Phone className="w-4 h-4" />
                Sign in with Phone
              </button>
            </div>
          )}

          {/* Login Card */}
          {/* Login Card */}
          {loginMethod && (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <button
                type="button"
                onClick={() => handleMethodChange(null as any)}
                className="text-sm text-[#0284C7] hover:underline mb-4"
              >
                ← Change sign in method
              </button>

              <h2 className="text-2xl font-bold text-gray-900 mb-6">Login</h2>

              {generalError && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-800">{generalError}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {loginMethod === 'EMAIL' ? (
                  <Input
                    label="Email"
                    name="loginValue"
                    value={formData.loginValue}
                    onChange={handleChange}
                    error={errors.loginValue}
                    placeholder="Enter your email"
                    icon={Mail}
                  />
                ) : (
                  <Input
                    label="Phone Number"
                    name="loginValue"
                    value={formData.loginValue}
                    onChange={handleChange}
                    error={errors.loginValue}
                    placeholder="Enter your phone"
                    maxLength={10}
                    icon={Phone}
                  />
                )}

                <div className="relative">
                  <Input
                    label="Password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    error={errors.password}
                    placeholder="Enter your password"
                    icon={Lock}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-9 text-gray-400 hover:text-gray-600 focus:outline-none"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={loading}
                >
                  {loading ? 'Logging in...' : 'Login'}
                </Button>
              </form>

              {/* Links */}
              <div className="mt-6 space-y-3 text-center">
                <Link
                  to="/setup"
                  className="block text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  First time user? Activate your portal
                </Link>
              </div>
            </div>
          )}

          {/* Info */}
          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Need help? Contact your HR department</p>
          </div>
        </div>
      </div>

      {/* Right Side - Background Image (Hidden on mobile) */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <img
          src={empBg}
          alt="EmployMe"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};