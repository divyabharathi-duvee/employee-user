import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { employeePortalAPI } from '../../services/employeePortalAPI';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { TermsAndConditions } from '../../components/TermsAndConditions';
import { validateAadhar, formatAadhar } from '../../utils/validation';
import { User, Lock, Calendar, AlertCircle, CheckCircle, Eye, EyeOff, FileText } from 'lucide-react';

export const EmployeeSetup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    aadharNumber: '',
    dateOfBirth: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [generalError, setGeneralError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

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

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!acceptedTerms) {
      newErrors.terms = 'You must accept the Terms & Conditions';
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
      await employeePortalAPI.setupPortal(
        formData.aadharNumber,
        formData.dateOfBirth,
        formData.password
      );
      setSuccess(true);
      setTimeout(() => {
        navigate('/employee/login');
      }, 2000);
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || 'Setup failed. Please try again.';
      setGeneralError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 rounded-full mb-4">
            <User className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Activate Your Portal</h1>
          <p className="text-gray-600">Set up your EmployMe access</p>
        </div>

        {/* Setup Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Portal Setup</h2>

          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-900">Portal activated successfully!</p>
                <p className="text-sm text-green-700 mt-1">Redirecting to login...</p>
              </div>
            </div>
          )}

          {generalError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{generalError}</p>
            </div>
          )}

          {!success && (
            <>
              <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  To verify your identity, please enter your Aadhar number and date of birth 
                  as registered with your employer.
                </p>
              </div>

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

                <Input
                  label="Date of Birth"
                  name="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  error={errors.dateOfBirth}
                  icon={Calendar}
                />

                <div className="relative">
                  <Input
                    label="Create Password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    error={errors.password}
                    placeholder="At least 6 characters"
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

                <div className="relative">
                  <Input
                    label="Confirm Password"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    error={errors.confirmPassword}
                    placeholder="Re-enter password"
                    icon={Lock}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-9 text-gray-400 hover:text-gray-600 focus:outline-none"
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                {/* Terms & Conditions */}
                <div className="pt-4">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={acceptedTerms}
                      onChange={(e) => {
                        setAcceptedTerms(e.target.checked);
                        if (errors.terms) {
                          setErrors(prev => ({ ...prev, terms: '' }));
                        }
                      }}
                      className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="terms" className="text-sm text-gray-700">
                      I have read and agree to the{' '}
                      <button
                        type="button"
                        onClick={() => setShowTermsModal(true)}
                        className="text-blue-600 hover:text-blue-800 font-semibold underline inline-flex items-center gap-1"
                      >
                        <FileText className="w-4 h-4" />
                        Terms & Conditions
                      </button>
                    </label>
                  </div>
                  {errors.terms && (
                    <p className="text-red-600 text-sm mt-2 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      {errors.terms}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={loading || !acceptedTerms}
                >
                  {loading ? 'Activating...' : 'Activate Portal'}
                </Button>
              </form>

              {/* Terms & Conditions Modal */}
              <TermsAndConditions
                isOpen={showTermsModal}
                onClose={() => setShowTermsModal(false)}
                userType="employee"
              />
            </>
          )}

          {/* Links */}
          <div className="mt-6 space-y-3 text-center">
            <Link
              to="/employee/login"
              className="block text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              Already have an account? Login
            </Link>
            {/* <Link
              to="/login"
              className="block text-sm text-gray-600 hover:text-gray-800"
            >
              HR Login →
            </Link> */}
          </div>
        </div>

        {/* Help */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Having trouble? Contact your HR department</p>
        </div>
      </div>
    </div>
  );
};
