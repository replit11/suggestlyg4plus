import React, { useState, useEffect } from &#39;react&#39;;
import { motion, AnimatePresence } from &#39;framer-motion&#39;;
import {
  Settings,
  X,
  Save,
  RefreshCw,
  Palette,
  Font,
  Eye,
  Shield,
  Globe,
  Database,
  Bell,
  User,
  Lock,
  Key,
  Download,
  Upload,
  Trash2,
  CheckCircle,
  AlertTriangle,
  Info } from &#39;lucide-react&#39;;
import toast from &#39;react-hot-toast&#39;;

const SettingsPanel = ($2) => {
  const [localSettings, setLocalSettings] = useState(settings || {});
  const [activeTab, setActiveTab] = useState(&#39;general&#39;);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (settings) {
      setLocalSettings(settings);
    }
  }, [settings]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSave(localSettings);
      toast.success(&#39;Settings saved successfully!&#39;);
    } catch (error) {
      toast.error(&#39;Failed to save settings&#39;);
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    setLocalSettings(settings || {});
    toast.success(&#39;Settings reset to defaults&#39;);
  };

  const tabs = [
    { id: &#39;general&#39;, label: &#39;General&#39;, icon: Settings },
    { id: &#39;appearance&#39;, label: &#39;Appearance&#39;, icon: Palette },
    { id: &#39;security&#39;, label: &#39;Security&#39;, icon: Shield },
    { id: &#39;notifications&#39;, label: &#39;Notifications&#39;, icon: Bell },
    { id: &#39;data&#39;, label: &#39;Data & Privacy&#39;, icon: Database },
    { id: &#39;advanced&#39;, label: &#39;Advanced&#39;, icon: Key },
  ];

  const updateSetting = (key, value) => {
    setLocalSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const updateNestedSetting = (parent, key, value) => {
    setLocalSettings((prev) => ({
      ...prev,
      [parent]: {
        ...prev[parent],
        [key]: value,
      } }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className=&quot;fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4&quot;
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className=&quot;bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden&quot;
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className=&quot;flex items-center justify-between p-6 border-b border-gray-200&quot;>
              <div className=&quot;flex items-center space-x-3&quot;>
                <Settings className=&quot;w-6 h-6 text-gray-600&quot; />
                <h2 className=&quot;text-xl font-semibold text-gray-900&quot;>{title}</h2>
              </div>
              <button
                onClick={onClose}
                className=&quot;p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100&quot;
              >
                <X className=&quot;w-5 h-5&quot; />
              </button>
            </div>

            <div className=&quot;flex h-[calc(90vh-140px)]&quot;>
              {/* Sidebar */}
              <div className=&quot;w-64 bg-gray-50 border-r border-gray-200 p-4&quot;>
                <nav className=&quot;space-y-2&quot;>
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          activeTab === tab.id
                            ? &#39;bg-blue-100 text-blue-700&#39;
                            : &#39;text-gray-600 hover:bg-gray-100&#39;
                        }`}
                      >
                        <Icon className=&quot;w-4 h-4&quot; />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Content */}
              <div className=&quot;flex-1 overflow-y-auto p-6&quot;>
                <AnimatePresence mode=&quot;wait&quot;>
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className=&quot;space-y-6&quot;
                  >
                    {/* General Settings */}
                    {activeTab === &#39;general&#39; && (
                      <div className=&quot;space-y-6&quot;>
                        <div>
                          <h3 className=&quot;text-lg font-medium text-gray-900 mb-4&quot;>
                            General Settings
                          </h3>
                          <div className=&quot;space-y-4&quot;>
                            <div>
                              <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>
                                Language
                              </label>
                              <select
                                value={localSettings.language || &#39;en&#39;}
                                onChange={(e) => updateSetting(&#39;language&#39;, e.target.value)}
                                className=&quot;w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent&quot;
                              >
                                <option value=&quot;en&quot;>English</option>
                                <option value=&quot;es&quot;>Spanish</option>
                                <option value=&quot;fr&quot;>French</option>
                                <option value=&quot;de&quot;>German</option>
                                <option value=&quot;it&quot;>Italian</option>
                              </select>
                            </div>
                            <div>
                              <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>
                                Time Zone
                              </label>
                              <select
                                value={localSettings.timezone || &#39;UTC&#39;}
                                onChange={(e) => updateSetting(&#39;timezone&#39;, e.target.value)}
                                className=&quot;w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent&quot;
                              >
                                <option value=&quot;UTC&quot;>UTC</option>
                                <option value=&quot;America/New_York&quot;>Eastern Time</option>
                                <option value=&quot;America/Chicago&quot;>Central Time</option>
                                <option value=&quot;America/Denver&quot;>Mountain Time</option>
                                <option value=&quot;America/Los_Angeles&quot;>Pacific Time</option>
                                <option value=&quot;Europe/London&quot;>London</option>
                                <option value=&quot;Europe/Paris&quot;>Paris</option>
                                <option value=&quot;Asia/Tokyo&quot;>Tokyo</option>
                              </select>
                            </div>
                            <div className=&quot;flex items-center&quot;>
                              <input
                                type=&quot;checkbox&quot;
                                id=&quot;autoSave&quot;
                                checked={localSettings.autoSave ?? true}
                                onChange={(e) => updateSetting(&#39;autoSave&#39;, e.target.checked)}
                                className=&quot;h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded&quot;
                              />
                              <label
                                htmlFor=&quot;autoSave&quot;
                                className=&quot;ml-2 block text-sm text-gray-900&quot;
                              >
                                Auto-save changes
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Appearance Settings */}
                    {activeTab === &#39;appearance&#39; && (
                      <div className=&quot;space-y-6&quot;>
                        <div>
                          <h3 className=&quot;text-lg font-medium text-gray-900 mb-4&quot;>Appearance</h3>
                          <div className=&quot;space-y-4&quot;>
                            <div>
                              <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>
                                Theme
                              </label>
                              <select
                                value={localSettings.theme || &#39;light&#39;}
                                onChange={(e) => updateSetting(&#39;theme&#39;, e.target.value)}
                                className=&quot;w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent&quot;
                              >
                                <option value=&quot;light&quot;>Light</option>
                                <option value=&quot;dark&quot;>Dark</option>
                                <option value=&quot;auto&quot;>Auto (System)</option>
                              </select>
                            </div>
                            <div>
                              <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>
                                Primary Color
                              </label>
                              <input
                                type=&quot;color&quot;
                                value={localSettings.primaryColor || &#39;#3b82f6&#39;}
                                onChange={(e) => updateSetting(&#39;primaryColor&#39;, e.target.value)}
                                className=&quot;w-full h-10 border border-gray-300 rounded-lg&quot;
                              />
                            </div>
                            <div>
                              <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>
                                Font Size
                              </label>
                              <select
                                value={localSettings.fontSize || &#39;medium&#39;}
                                onChange={(e) => updateSetting(&#39;fontSize&#39;, e.target.value)}
                                className=&quot;w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent&quot;
                              >
                                <option value=&quot;small&quot;>Small</option>
                                <option value=&quot;medium&quot;>Medium</option>
                                <option value=&quot;large&quot;>Large</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Security Settings */}
                    {activeTab === &#39;security&#39; && (
                      <div className=&quot;space-y-6&quot;>
                        <div>
                          <h3 className=&quot;text-lg font-medium text-gray-900 mb-4&quot;>Security</h3>
                          <div className=&quot;space-y-4&quot;>
                            <div className=&quot;flex items-center justify-between p-4 bg-gray-50 rounded-lg&quot;>
                              <div>
                                <h4 className=&quot;font-medium text-gray-900&quot;>
                                  Two-Factor Authentication
                                </h4>
                                <p className=&quot;text-sm text-gray-600&quot;>
                                  Add an extra layer of security to your account
                                </p>
                              </div>
                              <button className=&quot;px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700&quot;>
                                Enable
                              </button>
                            </div>
                            <div className=&quot;flex items-center&quot;>
                              <input
                                type=&quot;checkbox&quot;
                                id=&quot;sessionTimeout&quot;
                                checked={localSettings.sessionTimeout ?? true}
                                onChange={(e) => updateSetting(&#39;sessionTimeout&#39;, e.target.checked)}
                                className=&quot;h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded&quot;
                              />
                              <label
                                htmlFor=&quot;sessionTimeout&quot;
                                className=&quot;ml-2 block text-sm text-gray-900&quot;
                              >
                                Auto-logout after inactivity
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Notifications Settings */}
                    {activeTab === &#39;notifications&#39; && (
                      <div className=&quot;space-y-6&quot;>
                        <div>
                          <h3 className=&quot;text-lg font-medium text-gray-900 mb-4&quot;>Notifications</h3>
                          <div className=&quot;space-y-4&quot;>
                            <div className=&quot;flex items-center&quot;>
                              <input
                                type=&quot;checkbox&quot;
                                id=&quot;emailNotifications&quot;
                                checked={localSettings.emailNotifications ?? true}
                                onChange={(e) =>
                                  updateSetting(&#39;emailNotifications&#39;, e.target.checked)
                                }
                                className=&quot;h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded&quot;
                              />
                              <label
                                htmlFor=&quot;emailNotifications&quot;
                                className=&quot;ml-2 block text-sm text-gray-900&quot;
                              >
                                Email notifications
                              </label>
                            </div>
                            <div className=&quot;flex items-center&quot;>
                              <input
                                type=&quot;checkbox&quot;
                                id=&quot;pushNotifications&quot;
                                checked={localSettings.pushNotifications ?? false}
                                onChange={(e) =>
                                  updateSetting(&#39;pushNotifications&#39;, e.target.checked)
                                }
                                className=&quot;h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded&quot;
                              />
                              <label
                                htmlFor=&quot;pushNotifications&quot;
                                className=&quot;ml-2 block text-sm text-gray-900&quot;
                              >
                                Push notifications
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Data & Privacy Settings */}
                    {activeTab === &#39;data&#39; && (
                      <div className=&quot;space-y-6&quot;>
                        <div>
                          <h3 className=&quot;text-lg font-medium text-gray-900 mb-4&quot;>Data & Privacy</h3>
                          <div className=&quot;space-y-4&quot;>
                            <div className=&quot;flex items-center justify-between p-4 bg-gray-50 rounded-lg&quot;>
                              <div>
                                <h4 className=&quot;font-medium text-gray-900&quot;>Export Data</h4>
                                <p className=&quot;text-sm text-gray-600&quot;>Download all your data</p>
                              </div>
                              <button className=&quot;px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700&quot;>
                                <Download className=&quot;w-4 h-4&quot; />
                              </button>
                            </div>
                            <div className=&quot;flex items-center justify-between p-4 bg-gray-50 rounded-lg&quot;>
                              <div>
                                <h4 className=&quot;font-medium text-gray-900&quot;>Delete Account</h4>
                                <p className=&quot;text-sm text-gray-600&quot;>
                                  Permanently delete your account and data
                                </p>
                              </div>
                              <button className=&quot;px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700&quot;>
                                <Trash2 className=&quot;w-4 h-4&quot; />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Advanced Settings */}
                    {activeTab === &#39;advanced&#39; && (
                      <div className=&quot;space-y-6&quot;>
                        <div>
                          <h3 className=&quot;text-lg font-medium text-gray-900 mb-4&quot;>Advanced</h3>
                          <div className=&quot;space-y-4&quot;>
                            <div className=&quot;flex items-center&quot;>
                              <input
                                type=&quot;checkbox&quot;
                                id=&quot;debugMode&quot;
                                checked={localSettings.debugMode ?? false}
                                onChange={(e) => updateSetting(&#39;debugMode&#39;, e.target.checked)}
                                className=&quot;h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded&quot;
                              />
                              <label
                                htmlFor=&quot;debugMode&quot;
                                className=&quot;ml-2 block text-sm text-gray-900&quot;
                              >
                                Debug mode
                              </label>
                            </div>
                            <div className=&quot;flex items-center&quot;>
                              <input
                                type=&quot;checkbox&quot;
                                id=&quot;analytics&quot;
                                checked={localSettings.analytics ?? true}
                                onChange={(e) => updateSetting(&#39;analytics&#39;, e.target.checked)}
                                className=&quot;h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded&quot;
                              />
                              <label
                                htmlFor=&quot;analytics&quot;
                                className=&quot;ml-2 block text-sm text-gray-900&quot;
                              >
                                Enable analytics
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Footer */}
            <div className=&quot;flex items-center justify-between p-6 border-t border-gray-200&quot;>
              <button
                onClick={handleReset}
                className=&quot;flex items-center space-x-2 px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200&quot;
              >
                <RefreshCw className=&quot;w-4 h-4&quot; />
                <span>Reset</span>
              </button>
              <div className=&quot;flex items-center space-x-3&quot;>
                <button
                  onClick={onClose}
                  className=&quot;px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200&quot;
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className=&quot;flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50&quot;
                >
                  {isSaving ? (
                    <RefreshCw className=&quot;w-4 h-4 animate-spin&quot; />
                  ) : (
                    <Save className=&quot;w-4 h-4&quot; />
                  )}
                  <span>{isSaving ? &#39;Saving...&#39; : &#39;Save Changes&#39;}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SettingsPanel;
