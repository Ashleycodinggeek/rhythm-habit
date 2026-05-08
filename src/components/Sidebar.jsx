import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Leaf,
  Home,
  BookOpen,
  Shield,
  Zap,
  BarChart3,
  Menu,
  X,
  Settings,
} from 'lucide-react';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/' },
    { icon: Zap, label: 'Habits', path: '/habits' },
    { icon: Shield, label: 'Blocking', path: '/blocking' },
    { icon: BookOpen, label: 'Read', path: '/read' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 left-6 z-50 md:hidden bg-emerald-50 hover:bg-emerald-100 p-2 rounded-lg transition-colors"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-sidebar bg-white border-r border-emerald-100 flex flex-col transition-all duration-300 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Logo Section */}
        <div className="p-8 border-b border-emerald-50">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
              <Leaf className="text-white" size={24} strokeWidth={1.5} />
            </div>
            <h1 className="text-2xl font-serif font-bold text-emerald-900">Rhythm</h1>
          </div>
          <p className="text-sm text-sage-600 font-light">Find your natural pace</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  active
                    ? 'bg-emerald-50 text-emerald-700 font-medium shadow-soft'
                    : 'text-sage-700 hover:bg-emerald-50/50 hover:text-emerald-600'
                }`}
              >
                <Icon size={20} strokeWidth={1.5} />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-emerald-50 space-y-4">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sage-700 hover:bg-emerald-50/50 transition-all">
            <Settings size={20} strokeWidth={1.5} />
            <span className="text-sm">Settings</span>
          </button>

          {/* Status Badge */}
          <div className="bg-emerald-50 rounded-xl p-4 text-center">
            <p className="text-xs text-sage-600 mb-2">Extension Status</p>
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-soft"></div>
              <span className="text-sm font-medium text-emerald-700">Connected</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
