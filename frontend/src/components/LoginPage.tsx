import { useState } from 'react';
import { ArrowLeft, Shield, CheckCircle2, Mail, Key } from 'lucide-react';
import type { UserRole } from '../App';
import api from "../api/axios";

interface LoginPageProps {
  role: UserRole;
  onLogin: (role: UserRole) => void;
  onBack: () => void;
}

export default function LoginPage({ role, onLogin, onBack }: LoginPageProps) {
  const [step, setStep] = useState(1);
  const [loginMethod, setLoginMethod] = useState<'aadhaar' | 'apar' | 'aishe' | 'email'>('aadhaar');
  const [credentials, setCredentials] = useState({ identifier: '', otp: '' });
  const [loading, setLoading] = useState(false);   // ✅ correct place

  const getLoginTitle = () => {
    switch (role) {
      case 'government': return 'Government Portal Login';
      case 'institution': return 'Institution Portal Login';
      case 'teacher': return 'Teacher Portal Login';
      case 'student': return 'Student Portal Login';
      default: return 'Login';
    }
  };

  const getLoginMethods = () => {
    switch (role) {
      case 'government':
        return [
          { id: 'aadhaar', label: 'Aadhaar Login', placeholder: 'Enter 12-digit Aadhaar number' },
          { id: 'email', label: 'Email/OTP Login', placeholder: 'Enter official email' }
        ];
      case 'institution':
        return [
          { id: 'aishe', label: 'AISHE Code Login', placeholder: 'Enter AISHE code' },
          { id: 'email', label: 'Email/OTP Login', placeholder: 'Enter institutional email' }
        ];
      case 'teacher':
        return [
          { id: 'apar', label: 'APAR ID Login', placeholder: 'Enter APAR ID' },
          { id: 'aadhaar', label: 'Aadhaar Login', placeholder: 'Enter 12-digit Aadhaar number' },
          { id: 'email', label: 'Email/OTP Login', placeholder: 'Enter email' }
        ];
      case 'student':
        return [
          { id: 'aadhaar', label: 'Aadhaar Login', placeholder: 'Enter 12-digit Aadhaar number' },
          { id: 'email', label: 'Email/OTP Login', placeholder: 'Enter student email' }
        ];
      default:
        return [];
    }
  };

  const getPayload = () => {
    const payload: any = { role, method: loginMethod };

    if (loginMethod === "aadhaar") payload.aadhaar = credentials.identifier;
    if (loginMethod === "apar") payload.apar = credentials.identifier;
    if (loginMethod === "aishe") payload.aishe = credentials.identifier;
    if (loginMethod === "email") payload.email = credentials.identifier;

    return payload;
  };

  const handleSendOTP = async () => {
    try {
      setLoading(true);

      const res = await api.post("/auth/send-otp", getPayload());
      alert(`OTP Sent! (Dev OTP: ${res.data.devOtp})`);
      setStep(2);

    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to send OTP.");
    }
    setLoading(false);
  };

  const handleVerifyOTP = async () => {
    try {
      setLoading(true);

      const res = await api.post("/auth/verify-otp", {
        ...getPayload(),
        otp: credentials.otp,
      });

      localStorage.setItem("token", res.data.token);
      onLogin(res.data.user.role);

    } catch (err: any) {
      alert(err.response?.data?.message || "Invalid OTP.");
    }
    setLoading(false);
  };

  const methods = getLoginMethods();
  const currentMethod = methods.find(m => m.id === loginMethod) || methods[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        
        <button onClick={onBack} className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">

          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-gray-900 mb-2">{getLoginTitle()}</h2>
            <p className="text-gray-600">Secure access to U-EDIP platform</p>
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-3">Select Login Method</label>
            <div className="grid grid-cols-1 gap-2">
              {methods.map((method) => (
                <button
                  key={method.id}
                  onClick={() => {
                    setLoginMethod(method.id as any);
                    setStep(1);
                    setCredentials({ identifier: '', otp: '' });
                  }}
                  className={`p-3 rounded-lg border-2 transition-all text-left ${
                    loginMethod === method.id
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  {method.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step >= 1 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                {step > 1 ? <CheckCircle2 className="w-5 h-5" /> : '1'}
              </div>
              <span className="text-gray-700">Enter ID</span>
            </div>
            <div className="w-12 h-0.5 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step >= 2 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                2
              </div>
              <span className="text-gray-700">Verify OTP</span>
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">{currentMethod.label}</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={credentials.identifier}
                    onChange={(e) => setCredentials({ ...credentials, identifier: e.target.value })}
                    placeholder={currentMethod.placeholder}
                    className="w-full pl-11 pr-4 py-3 border rounded-lg"
                  />
                </div>
              </div>

              <button
                onClick={handleSendOTP}
                disabled={!credentials.identifier || loading}
                className="w-full bg-indigo-600 text-white py-3 rounded-lg disabled:bg-gray-300"
              >
                {loading ? "Sending…" : "Send OTP"}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                <p className="text-emerald-800">OTP sent to registered device</p>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Enter OTP</label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    maxLength={6}
                    value={credentials.otp}
                    onChange={(e) => setCredentials({ ...credentials, otp: e.target.value })}
                    placeholder="Enter 6-digit OTP"
                    className="w-full pl-11 pr-4 py-3 border rounded-lg"
                  />
                </div>
              </div>

              <button
                onClick={handleVerifyOTP}
                disabled={credentials.otp.length !== 6 || loading}
                className="w-full bg-emerald-600 text-white py-3 rounded-lg disabled:bg-gray-300"
              >
                {loading ? "Verifying…" : "Verify & Login"}
              </button>

              <button
                onClick={() => setStep(1)}
                className="w-full text-indigo-600"
              >
                Resend OTP
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
