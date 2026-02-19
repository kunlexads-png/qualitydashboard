import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { authService } from '../services/authService';
import { Lock, User as UserIcon, Shield, Microscope, Briefcase } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (email: string) => {
    setIsLoading(true);
    const user = await authService.login(email);
    setIsLoading(false);
    if (user) {
      onLogin(user);
    }
  };

  const roles = [
    { 
      title: 'Admin', 
      email: 'admin@ofi.com', 
      icon: Shield, 
      desc: 'Manage users & system settings',
      color: 'bg-purple-100 text-purple-700 border-purple-200'
    },
    { 
      title: 'Manager', 
      email: 'manager@ofi.com', 
      icon: Briefcase, 
      desc: 'View reports & approve batches',
      color: 'bg-blue-100 text-blue-700 border-blue-200'
    },
    { 
      title: 'Quality Officer', 
      email: 'quality@ofi.com', 
      icon: Microscope, 
      desc: 'Input moisture & defect data',
      color: 'bg-green-100 text-green-700 border-green-200'
    }
  ];

  return (
    <div className="min-h-screen bg-[#831843] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-pink-900">
        <div className="bg-[#500724] p-8 text-center text-white">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/20">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold">OFI Quality Dashboard</h1>
          <p className="text-pink-200 text-sm mt-2">Secure Access Control</p>
        </div>

        <div className="p-8">
          <h2 className="text-gray-800 font-bold mb-6 text-center">Select User Role</h2>
          
          <div className="space-y-3">
            {roles.map((role) => (
              <button
                key={role.email}
                onClick={() => handleLogin(role.email)}
                disabled={isLoading}
                className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all hover:scale-[1.02] active:scale-95 text-left group ${role.color} border-transparent hover:border-current bg-opacity-50`}
              >
                <div className={`p-3 rounded-full bg-white shadow-sm shrink-0`}>
                  <role.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base">{role.title}</h3>
                  <p className="text-xs opacity-80">{role.desc}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-gray-400">
              {isLoading ? 'Authenticating...' : 'Protected by OFI Security Services'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;