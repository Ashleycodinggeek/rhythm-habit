import React, { useState } from 'react';
import { useRhythmStore } from '../context/store';
import { Shield, Plus, Trash2, X, Zap, Chrome } from 'lucide-react';

export default function BlockingPage() {
  const {
    blockedSites,
    quickShieldEnabled,
    isExtensionInstalled,
    isBlockerActive,
    addBlockedSite,
    removeBlockedSite,
    toggleQuickShield,
    toggleBlocker,
    setExtensionInstalled,
  } = useRhythmStore();

  const [newSite, setNewSite] = useState('');
  const [showInput, setShowInput] = useState(false);

  const handleAddSite = (e) => {
    e.preventDefault();
    if (newSite.trim()) {
      addBlockedSite(newSite.trim());
      setNewSite('');
      setShowInput(false);
    }
  };

  const handleInstallExtension = () => {
    // Simulate extension installation
    setTimeout(() => {
      setExtensionInstalled(true);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/30 to-white p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="text-emerald-600" size={32} strokeWidth={1.5} />
            <h1 className="text-3xl font-serif text-emerald-950">Digital Shield</h1>
          </div>
          <p className="text-lg text-sage-700 font-light">
            Protect your flow by blocking distracting websites.
          </p>
        </div>

        {/* Extension Installation CTA */}
        <div className="mb-10">
          {!isExtensionInstalled ? (
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 p-8 md:p-12 shadow-lg">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full -ml-20 -mb-20"></div>

              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                  <div className="flex-1">
                    <h2 className="text-2xl font-serif font-bold text-white mb-2">
                      Extend Your Protection
                    </h2>
                    <p className="text-emerald-50 font-light mb-6">
                      Install the Rhythm Chrome extension to automatically block distracting websites and stay in your natural flow.
                    </p>
                    <button
                      onClick={handleInstallExtension}
                      className="inline-flex items-center gap-2 bg-white text-emerald-700 px-6 py-3 rounded-xl font-medium hover:bg-emerald-50 transition-all shadow-lg"
                    >
                      <Chrome size={20} />
                      Install Chrome Extension
                    </button>
                  </div>
                  <div className="w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Zap className="text-white" size={48} strokeWidth={1} />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-white border-2 border-emerald-200 p-8 md:p-12 shadow-soft">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse-soft"></div>
                    <h2 className="text-xl font-serif font-bold text-emerald-950">
                      Extension Connected
                    </h2>
                  </div>
                  <p className="text-sage-700 font-light mb-6">
                    Your Rhythm extension is active and ready to protect your focus.
                  </p>
                </div>

                {/* Toggle Switch */}
                <div className="flex items-center gap-4 flex-shrink-0">
                  <div className="text-center">
                    <p className="text-xs text-sage-600 mb-3 font-medium uppercase tracking-wide">
                      Blocker Status
                    </p>
                    <button
                      onClick={toggleBlocker}
                      className={`relative w-16 h-8 rounded-full transition-colors ${
                        isBlockerActive ? 'bg-emerald-500' : 'bg-sage-300'
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg transition-all ${
                          isBlockerActive ? 'right-1' : 'left-1'
                        }`}
                      />
                    </button>
                    <p className="text-xs text-sage-600 mt-2 font-medium">
                      {isBlockerActive ? 'ON' : 'OFF'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Shield Section */}
        <div className="mb-10">
          <div className="bg-white rounded-2xl p-8 shadow-soft border border-emerald-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-serif text-emerald-950">Quick Shield</h3>
                <p className="text-sm text-sage-600 font-light">
                  Automatically block adult and pornographic websites
                </p>
              </div>
              <button
                onClick={toggleQuickShield}
                className={`relative w-14 h-8 rounded-full transition-colors ${
                  quickShieldEnabled ? 'bg-emerald-500' : 'bg-sage-300'
                }`}
              >
                <div
                  className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg transition-all ${
                    quickShieldEnabled ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>

            {quickShieldEnabled && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {['pornhub.com', 'xvideos.com', 'xnxx.com', 'redtube.com'].map((site) => (
                  <div
                    key={site}
                    className="text-xs bg-emerald-50 text-emerald-700 px-3 py-2 rounded-lg font-medium truncate"
                  >
                    {site}
                  </div>
                ))}
                <div className="text-xs bg-emerald-50 text-emerald-600 px-3 py-2 rounded-lg font-medium flex items-center justify-center">
                  +26 more
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Custom Blocked Sites */}
        <div>
          <div className="mb-6">
            <h3 className="text-lg font-serif text-emerald-950 mb-2">Custom Blocks</h3>
            <p className="text-sm text-sage-600 font-light">
              Add specific websites you want to block from your browsing.
            </p>
          </div>

          {/* Add Site Form */}
          {showInput && (
            <form onSubmit={handleAddSite} className="mb-6">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSite}
                  onChange={(e) => setNewSite(e.target.value)}
                  placeholder="e.g., instagram.com"
                  className="flex-1 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-4 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => setShowInput(false)}
                  className="px-4 py-3 bg-sage-100 text-sage-700 rounded-xl hover:bg-sage-200 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </form>
          )}

          {/* Blocked Sites List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {blockedSites.map((site) => (
              <div
                key={site}
                className="flex items-center justify-between bg-white rounded-xl p-4 border border-emerald-100 shadow-soft hover:shadow-medium transition-all"
              >
                <div className="flex items-center gap-3">
                  <Shield size={18} className="text-emerald-600" />
                  <span className="font-medium text-emerald-950">{site}</span>
                </div>
                <button
                  onClick={() => removeBlockedSite(site)}
                  className="p-2 hover:bg-red-50 rounded-lg transition-colors text-sage-500 hover:text-red-500"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          {!showInput && (
            <button
              onClick={() => setShowInput(true)}
              className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium py-2 px-4 rounded-lg hover:bg-emerald-50 transition-colors"
            >
              <Plus size={20} />
              Add Custom Block
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
