import { useState } from 'react';
import { X, FileText, Shield, Users, Database, AlertTriangle, CheckCircle } from 'lucide-react';

interface TermsAndConditionsProps {
  isOpen: boolean;
  onClose: () => void;
  userType: 'company' | 'employee';
}

export const TermsAndConditions = ({ isOpen, onClose, userType }: TermsAndConditionsProps) => {
  const [hasScrolled, setHasScrolled] = useState(false);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const element = e.currentTarget;
    const scrolledToBottom = element.scrollHeight - element.scrollTop <= element.clientHeight + 50;
    if (scrolledToBottom) {
      setHasScrolled(true);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 border-b flex items-center justify-between bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-2xl">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6" />
            <div>
              <h2 className="text-xl font-bold">Terms & Conditions</h2>
              <p className="text-sm text-blue-100">HR Management System</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scroll Indicator */}
        {!hasScrolled && (
          <div className="px-6 py-2 bg-yellow-50 border-b border-yellow-200 text-center">
            <p className="text-sm text-yellow-800 flex items-center justify-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Please scroll down to read the complete terms before accepting
            </p>
          </div>
        )}

        {/* Content */}
        <div 
          className="px-6 py-4 overflow-y-auto flex-1 text-gray-700"
          onScroll={handleScroll}
        >
          <div className="space-y-6">
            {/* Introduction */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-3">1. Agreement Overview</h3>
              <p className="text-sm leading-relaxed">
                Welcome to our HR Management System. This agreement governs your use of our platform 
                {userType === 'company' 
                  ? ' for managing employee records, work history, and employment documentation.' 
                  : ' for accessing your employment records and managing your professional profile.'}
              </p>
              <p className="text-sm leading-relaxed mt-2">
                By {userType === 'company' ? 'registering your company' : 'activating your EmployMe'}, 
                you acknowledge that you have read, understood, and agree to be bound by these Terms & Conditions.
              </p>
            </section>

            {/* Data Accuracy */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                2. Data Accuracy & Integrity
              </h3>
              {userType === 'company' ? (
                <div className="space-y-2 text-sm">
                  <p className="font-semibold text-gray-800">Company Responsibilities:</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>You agree to provide accurate and truthful employee information</li>
                    <li>All employment records, including status changes, must reflect actual employment events</li>
                    <li>You must not falsify employee records, termination reasons, or work history</li>
                    <li>You are responsible for maintaining updated contact information and business details</li>
                    <li>Any changes to employee status must be documented with valid reasons</li>
                  </ul>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 mt-3">
                    <p className="text-red-800 font-semibold text-sm flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      Important Warning:
                    </p>
                    <p className="text-red-700 text-sm mt-1">
                      Intentionally providing false information about employees (e.g., wrongful termination, 
                      false absconding status) may result in legal consequences and account suspension. 
                      Employees have the right to dispute incorrect information.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 text-sm">
                  <p className="font-semibold text-gray-800">Employee Rights:</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>You have the right to view all employment information recorded about you</li>
                    <li>You can dispute any incorrect or misleading information</li>
                    <li>You must provide accurate personal information during portal setup</li>
                    <li>You are responsible for maintaining the confidentiality of your password</li>
                    <li>You must acknowledge or dispute status changes within a reasonable timeframe</li>
                  </ul>
                </div>
              )}
            </section>

            {/* Privacy & Data Protection */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Database className="w-5 h-5 text-green-600" />
                3. Privacy & Data Protection
              </h3>
              <div className="space-y-2 text-sm">
                <p>We are committed to protecting your data:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>All personal and employment data is stored securely and encrypted</li>
                  <li>Data is only accessible to authorized parties (employer and employee)</li>
                  <li>We do not sell or share your data with third parties without consent</li>
                  <li>You can request data deletion in accordance with applicable laws</li>
                  <li>We comply with data protection regulations and privacy standards</li>
                </ul>
              </div>
            </section>

            {/* Dispute Resolution */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-600" />
                4. Dispute Resolution Mechanism
              </h3>
              <div className="space-y-2 text-sm">
                <p className="font-semibold text-gray-800">Our system provides a fair dispute process:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Employees can flag incorrect information directly through their portal</li>
                  <li>Companies will be notified of disputes and must review them promptly</li>
                  <li>Disputed records are marked clearly for transparency</li>
                  <li>Both parties should work towards resolution in good faith</li>
                  <li>Unresolved disputes may require external mediation or legal action</li>
                </ul>
              </div>
            </section>

            {/* User Obligations */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-3">5. User Obligations</h3>
              <div className="space-y-2 text-sm">
                <p className="font-semibold text-gray-800">You agree to:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Use the platform only for lawful purposes</li>
                  <li>Not attempt to access unauthorized data or accounts</li>
                  <li>Not interfere with the platform's security features</li>
                  <li>Report any security vulnerabilities or data breaches immediately</li>
                  <li>Maintain confidentiality of login credentials</li>
                  <li>Not share your account access with unauthorized persons</li>
                </ul>
              </div>
            </section>

            {/* Employment Certificates */}
            {userType === 'employee' && (
              <section>
                <h3 className="text-lg font-bold text-gray-900 mb-3">6. Employment Certificates</h3>
                <div className="space-y-2 text-sm">
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>Employment certificates are available only after employment has ended</li>
                    <li>Certificates are computer-generated based on recorded employment data</li>
                    <li>Certificate download is disabled during active disputes</li>
                    <li>You may download certificates as many times as needed</li>
                    <li>Certificates reflect information as recorded by your employer</li>
                  </ul>
                </div>
              </section>
            )}

            {/* Service Modifications */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {userType === 'employee' ? '7' : '6'}. Service Modifications & Termination
              </h3>
              <div className="space-y-2 text-sm">
                <p>We reserve the right to:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Modify or discontinue features with reasonable notice</li>
                  <li>Update these terms and conditions (users will be notified)</li>
                  <li>Suspend accounts that violate these terms</li>
                  <li>Perform maintenance that may temporarily affect service availability</li>
                </ul>
              </div>
            </section>

            {/* Liability Limitations */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {userType === 'employee' ? '8' : '7'}. Limitation of Liability
              </h3>
              <div className="space-y-2 text-sm">
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>The platform is provided "as is" without warranties of any kind</li>
                  <li>We are not responsible for disputes between employers and employees</li>
                  <li>We do not verify the accuracy of information entered by users</li>
                  <li>Users are responsible for resolving employment-related legal matters independently</li>
                  <li>We are not liable for indirect, incidental, or consequential damages</li>
                </ul>
              </div>
            </section>

            {/* Governing Law */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {userType === 'employee' ? '9' : '8'}. Governing Law
              </h3>
              <p className="text-sm">
                These terms are governed by the laws of India. Any disputes arising from the use of 
                this platform shall be subject to the exclusive jurisdiction of courts in India.
              </p>
            </section>

            {/* Contact Information */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {userType === 'employee' ? '10' : '9'}. Contact & Support
              </h3>
              <p className="text-sm">
                For questions, concerns, or support regarding these terms or the platform, 
                please contact your {userType === 'company' ? 'system administrator' : 'HR department'} 
                or our support team.
              </p>
            </section>

            {/* Acknowledgment */}
            <section className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-lg font-bold text-blue-900 mb-2 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Acknowledgment
              </h3>
              <p className="text-sm text-blue-800">
                By clicking "I Accept" or proceeding with {userType === 'company' ? 'registration' : 'portal activation'}, 
                you confirm that you have read, understood, and agree to abide by all terms and conditions 
                outlined above. You also acknowledge that violation of these terms may result in account 
                suspension or legal action.
              </p>
            </section>

            <div className="text-center py-4 text-xs text-gray-500">
              Last Updated: {new Date().toLocaleDateString('en-IN', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-gray-50 rounded-b-2xl">
          <button
            onClick={onClose}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
