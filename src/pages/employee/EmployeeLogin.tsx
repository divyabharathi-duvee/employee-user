import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { employeePortalAPI } from '../../services/employeePortalAPI';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { validateAadhar, formatAadhar } from '../../utils/validation';
import { User, Lock, AlertCircle, Eye, EyeOff } from 'lucide-react';
import empBg from '../../assets/Image/emp bg.jpeg';

export const EmployeeLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    aadharNumber: '',
    password: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    if (name === 'aadharNumber') {
      const formatted = formatAadhar(value);
      setFormData(prev => ({ ...prev, [name]: formatted }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    setGeneralError('');
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.aadharNumber) {
      newErrors.aadharNumber = 'Aadhar number is required';
    } else if (!validateAadhar(formData.aadharNumber)) {
      newErrors.aadharNumber = 'Invalid Aadhar number';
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

    try {
      await employeePortalAPI.login(formData.aadharNumber, formData.password);
      navigate('/employee/dashboard');
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || 'Login failed. Please try again.';
      setGeneralError(errorMsg);
      
      // Check if portal needs setup
      if (error.response?.data?.needsSetup) {
        setTimeout(() => {
          navigate('/employee/setup');
        }, 2000);
      }
    } finally {
      setLoading(false);
    }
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

          {/* Login Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Login</h2>

            {generalError && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-800">{generalError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Aadhar Number"
                name="aadharNumber"
                value={formData.aadharNumber}
                onChange={handleChange}
                error={errors.aadharNumber}
                placeholder="1234 5678 9012"
                maxLength={14}
                icon={User}
              />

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
                to="/employee/setup"
                className="block text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                First time user? Activate your portal
              </Link>
<<<<<<< HEAD
              <Link
=======
              {/* <Link
>>>>>>> main
                to="/login"
                className="block text-sm text-gray-600 hover:text-gray-800"
              >
                HR Login →
<<<<<<< HEAD
              </Link>
=======
              </Link> */}
>>>>>>> main
            </div>
          </div>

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
