import { Building2, Mail, Lock, Eye, EyeOff, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';

export function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Set authentication in localStorage
    localStorage.setItem('isAuthenticated', 'true');
    navigate('/dashboard');
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-8 relative overflow-hidden"
      style={{ backgroundColor: '#0F172A' }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(58, 134, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(58, 134, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />

      <div
        className="w-full max-w-6xl rounded-2xl overflow-hidden shadow-2xl relative z-10 flex"
        style={{
          backgroundColor: '#0F172A',
          border: '1px solid #1E293B',
          minHeight: '600px'
        }}
      >
        {/* Left Panel - Building Illustration */}
        <div
          className="hidden lg:flex lg:w-1/2 p-12 flex-col justify-between relative overflow-hidden"
          style={{ backgroundColor: '#0F172A' }}
        >
          {/* Logo and wordmark */}
          <div className="flex items-center gap-3 relative z-10">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: '#3A86FF' }}
            >
              <Building2 className="w-6 h-6" style={{ color: '#F8FAFC' }} />
            </div>
            <span style={{ color: '#F8FAFC', fontSize: '18px', fontWeight: 600 }}>
              BuildingDigitalTwin
            </span>
          </div>

          {/* Building Illustration */}
          <div className="flex-1 flex items-center justify-center relative">
            <svg
              viewBox="0 0 400 500"
              className="w-full h-full max-w-md"
              style={{ filter: 'drop-shadow(0 0 40px rgba(58, 134, 255, 0.2))' }}
            >
              {/* Building structure - isometric view */}
              <g transform="translate(200, 100)">
                {/* Main building tower */}
                <path
                  d="M 0,0 L 80,40 L 80,300 L 0,260 Z"
                  fill="#1E293B"
                  stroke="#334155"
                  strokeWidth="1"
                />
                <path
                  d="M 0,0 L -80,40 L -80,300 L 0,260 Z"
                  fill="#0F172A"
                  stroke="#334155"
                  strokeWidth="1"
                />
                <path
                  d="M -80,40 L 0,0 L 80,40 L 0,80 Z"
                  fill="#334155"
                  stroke="#334155"
                  strokeWidth="1"
                />

                {/* Windows pattern */}
                {[...Array(12)].map((_, floor) => (
                  <g key={floor}>
                    {/* Left side windows */}
                    {[...Array(3)].map((_, col) => (
                      <rect
                        key={`left-${col}`}
                        x={-65 + col * 20}
                        y={60 + floor * 20}
                        width="8"
                        height="12"
                        fill={Math.random() > 0.3 ? '#3A86FF' : '#1E293B'}
                        opacity={Math.random() > 0.3 ? 0.6 : 0.3}
                      />
                    ))}
                    {/* Right side windows */}
                    {[...Array(3)].map((_, col) => (
                      <rect
                        key={`right-${col}`}
                        x={15 + col * 20}
                        y={70 + floor * 20}
                        width="8"
                        height="12"
                        fill={Math.random() > 0.3 ? '#3A86FF' : '#1E293B'}
                        opacity={Math.random() > 0.3 ? 0.6 : 0.3}
                      />
                    ))}
                  </g>
                ))}

                {/* Glowing sensor nodes */}
                <circle cx="-40" cy="120" r="4" fill="#00C9A7">
                  <animate
                    attributeName="opacity"
                    values="0.3;1;0.3"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx="40" cy="140" r="4" fill="#3A86FF">
                  <animate
                    attributeName="opacity"
                    values="0.3;1;0.3"
                    dur="2.5s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx="-30" cy="200" r="4" fill="#00C9A7">
                  <animate
                    attributeName="opacity"
                    values="0.3;1;0.3"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx="50" cy="220" r="4" fill="#3A86FF">
                  <animate
                    attributeName="opacity"
                    values="0.3;1;0.3"
                    dur="2.2s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx="-50" cy="280" r="4" fill="#00C9A7">
                  <animate
                    attributeName="opacity"
                    values="0.3;1;0.3"
                    dur="2.8s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx="30" cy="300" r="4" fill="#3A86FF">
                  <animate
                    attributeName="opacity"
                    values="0.3;1;0.3"
                    dur="2.4s"
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Connection lines between sensors */}
                <line
                  x1="-40" y1="120"
                  x2="40" y2="140"
                  stroke="#3A86FF"
                  strokeWidth="1"
                  opacity="0.2"
                  strokeDasharray="4,4"
                />
                <line
                  x1="40" y1="140"
                  x2="-30" y2="200"
                  stroke="#00C9A7"
                  strokeWidth="1"
                  opacity="0.2"
                  strokeDasharray="4,4"
                />
              </g>
            </svg>
          </div>

          {/* Tagline */}
          <div className="relative z-10">
            <h2
              style={{
                color: '#F8FAFC',
                fontSize: '24px',
                fontWeight: 600,
                marginBottom: '8px'
              }}
            >
              Real-time intelligence
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '16px' }}>
              for your building
            </p>
          </div>
        </div>

        {/* Right Panel - Login Form */}
        <div
          className="w-full lg:w-1/2 p-12 flex items-center justify-center"
          style={{ backgroundColor: '#1E293B' }}
        >
          <div className="w-full max-w-md">
            <div className="mb-8">
              <h1 style={{ color: '#F8FAFC', fontSize: '24px', marginBottom: '8px' }}>
                Welcome back
              </h1>
              <p style={{ color: '#94A3B8', fontSize: '14px' }}>
                Sign in to your facility dashboard
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div>
                <label
                  htmlFor="email"
                  className="block mb-2"
                  style={{ color: '#F8FAFC', fontSize: '14px' }}
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5"
                    style={{ color: '#94A3B8' }}
                  />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@buildingdt.com"
                    className="w-full pl-12 pr-4 py-3 rounded-lg outline-none transition-colors"
                    style={{
                      backgroundColor: '#0F172A',
                      color: '#F8FAFC',
                      border: '1px solid #334155',
                    }}
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label
                  htmlFor="password"
                  className="block mb-2"
                  style={{ color: '#F8FAFC', fontSize: '14px' }}
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5"
                    style={{ color: '#94A3B8' }}
                  />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-12 pr-12 py-3 rounded-lg outline-none transition-colors"
                    style={{
                      backgroundColor: '#0F172A',
                      color: '#F8FAFC',
                      border: '1px solid #334155',
                    }}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" style={{ color: '#94A3B8' }} />
                    ) : (
                      <Eye className="w-5 h-5" style={{ color: '#94A3B8' }} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me Checkbox */}
              <div className="flex items-center">
                <input
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded cursor-pointer"
                  style={{
                    accentColor: '#3A86FF',
                  }}
                />
                <label
                  htmlFor="remember"
                  className="ml-2 cursor-pointer"
                  style={{ color: '#94A3B8', fontSize: '14px' }}
                >
                  Remember me
                </label>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                className="w-full py-3 rounded-lg transition-all"
                style={{
                  backgroundColor: '#3A86FF',
                  color: '#F8FAFC',
                  fontWeight: 600,
                }}
              >
                Sign In
              </button>

              {/* Forgot Password Link */}
              <div className="text-center">
                <a
                  href="#"
                  style={{ color: '#3A86FF', fontSize: '14px' }}
                  onClick={(e) => e.preventDefault()}
                >
                  Forgot password?
                </a>
              </div>

              {/* Role Indicator */}
              <div
                className="flex items-center justify-between p-3 rounded-lg mt-6"
                style={{ backgroundColor: '#0F172A' }}
              >
                <span style={{ color: '#94A3B8', fontSize: '13px' }}>
                  Logging in as: <span style={{ color: '#F8FAFC' }}>Facility Manager</span>
                </span>
                <ChevronDown className="w-4 h-4" style={{ color: '#94A3B8' }} />
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <p style={{ color: '#94A3B8', fontSize: '12px' }}>
          © 2025 BuildingDigitalTwin | <a href="#" style={{ color: '#94A3B8' }}>Privacy</a> | <a href="#" style={{ color: '#94A3B8' }}>Terms</a>
        </p>
      </div>
    </div>
  );
}
