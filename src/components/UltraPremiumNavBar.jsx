import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X, Search, Bell, Settings, User, Crown, Diamond, Sparkles, Zap, Brain, Rocket, Globe, ChevronDown, ChevronUp, ExternalLink, Download, BookOpen, HelpCircle, MessageSquare, Phone, Mail, MapPin, Clock, Star, Heart, Share2, Bookmark, MoreVertical, Sun, Moon, Monitor, Smartphone, Tablet, Wifi, Battery, Signal, Volume2, VolumeX, Play, Pause, RotateCcw, Maximize2, Minimize2, Lock, Unlock, Shield, Eye, EyeOff, Filter, Grid, List, Calendar, TrendingUp, BarChart3, PieChart, LineChart, Target, Award, Trophy, Medal, Badge, CheckCircle, AlertTriangle, Info, Plus, Minus, Edit, Trash2, Copy, Undo, Redo, Save, Upload, Download as DownloadIcon, RefreshCw, Power, PowerOff, WifiOff, Bluetooth, BluetoothOff, Usb, Cable, Plug, PlugZap } from 'lucide-react';
import EnhancedButton from './ui/EnhancedButton.jsx';
import { buttonActions } from '../utils/buttonActions.js';

const UltraPremiumNavBar = ({ onThemeChange, onLanguageChange }) => { const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [userProfile, setUserProfile] = useState({
    name: 'Premium User', avatar: '👑', tier: 'Ultra Premium', status: 'online' });
  const [systemStatus, setSystemStatus] = useState({ wifi: true, battery: 85, signal: 5, theme: 'dark', language: 'en' });

  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.9)'],
  );
  const backdropBlur = useTransform(scrollY, [0, 100], ['blur(0px)', 'blur(20px)']);

  const navRef = useRef(null);

  useEffect(() => { const handleScroll = () => {
      setIsScrolled(window.scrollY > 50); };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null); };
};

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navigationItems = [{ label: 'Home', href: '#home', icon: Home, badge: null },
    { label: 'Services', href: '#services', icon: Rocket, badge: 'New' },
    { label: 'AI Dashboard', href: '#dashboard', icon: Brain, badge: 'Live' },
    { label: 'Analytics', href: '#analytics', icon: BarChart3, badge: null },
    { label: 'Pricing', href: '#pricing', icon: Crown, badge: 'Premium' },
  ];

  const userMenuItems = [{ label: 'Profile', icon: User, action: () => buttonActions.openProfile() },
    { label: 'Settings', icon: Settings, action: () => buttonActions.openSettings() },
    { label: 'Help & Support', icon: HelpCircle, action: () => buttonActions.openSupport() },
    { label: 'Documentation', icon: BookOpen, action: () => buttonActions.openDocs() },
    { label: 'Download App', icon: Download, action: () => buttonActions.downloadApp() },
  ];

  const systemMenuItems = [{ label: 'Theme', icon: systemStatus.theme === 'dark' ? Moon : Sun, action: () => onThemeChange && onThemeChange() },
    { label: 'Language', icon: Globe, action: () => onLanguageChange && onLanguageChange() },
    { label: 'Notifications', icon: Bell, action: () => setActiveDropdown('notifications') },
    { label: 'System Status', icon: Shield, action: () => setActiveDropdown('system') },
  ];

  const handleSearch = (e) => { e.preventDefault();
    if (searchQuery.trim()) {
      buttonActions.search(searchQuery); };
};

  const toggleDropdown = (dropdown) => { setActiveDropdown(activeDropdown === dropdown ? null : dropdown); };

  return (
    <motion.nav
      ref={ navRef }
      style={ {
        backgroundColor, backdropFilter: backdropBlur }}
      className={ `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'border-b border-white/10' : ''; }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          { /* Logo */ }
          <motion.div
            initial={ { opacity: 0, x: -50 }}
            animate={ { opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
              <Crown className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">SUGGESTLY</h1>
              <p className="text-xs text-yellow-400 font-semibold">G4 PLUS</p>
            </div>
          </motion.div>

          { /* Desktop Navigation */ }
          <div className="hidden md:flex items-center gap-8">
            { navigationItems.map((item, index) => (
              <motion.div
                key={item.label }
                initial={ { opacity: 0, y: -20 }}
                animate={ { opacity: 1, y: 0 }}
                transition={ { delay: index * 0.1 }}
                className="relative group"
              >
                <EnhancedButton
                  href={ item.href }
                  variant="ghost"
                  size="sm"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  <item.icon className="w-4 h-4 mr-2" />
                  { item.label }
                  { item.badge && (
                    <span className="ml-2 px-2 py-1 text-xs bg-gradient-to-r from-yellow-400 to-orange-500 text-black rounded-full font-bold">
                      {item.badge }
                    </span>
                  )}
                </EnhancedButton>
              </motion.div>
            ))}
          </div>

          { /* Search Bar */ }
          <motion.div
            initial={ { opacity: 0, scale: 0.8 }}
            animate={ { opacity: 1, scale: 1 }}
            className="hidden lg:flex items-center flex-1 max-w-md mx-8"
          >
            <form onSubmit={ handleSearch } className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={ searchQuery }
                onChange={ (e) => setSearchQuery(e.target.value) }
                placeholder="Search features, services, or help..."
                className="w-full pl-10 pr-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400/50 transition-all duration-200"
              />
            </form>
          </motion.div>

          { /* Right Side Actions */ }
          <div className="flex items-center gap-4">
            { /* System Status */ }
            <div className="hidden lg:flex items-center gap-3 text-gray-400">
              <div className="flex items-center gap-1">
                <Wifi
                  className={ `w-4 h-4 ${systemStatus.wifi ? 'text-green-400' : 'text-red-400' }`}
                />
              </div>
              <div className="flex items-center gap-1">
                <Battery className="w-4 h-4" />
                <span className="text-xs">{ systemStatus.battery }%</span>
              </div>
              <div className="flex items-center gap-1">
                <Signal className="w-4 h-4" />
                <span className="text-xs">{ systemStatus.signal }/5</span>
              </div>
            </div>

            { /* Notifications */ }
            <motion.div
              whileHover={ { scale: 1.05 }}
              whileTap={ { scale: 0.95 }}
              className="relative"
            >
              <EnhancedButton
                onClick={ () => toggleDropdown('notifications') }
                variant="ghost"
                size="sm"
                icon={ <Bell className="w-5 h-5" /> }
                tooltip="Notifications"
                className="text-gray-300 hover:text-white"
              />
              { notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
              ) }
            </motion.div>

            { /* User Profile */ }
            <motion.div
              whileHover={ { scale: 1.05 }}
              whileTap={ { scale: 0.95 }}
              className="relative"
            >
              <EnhancedButton
                onClick={ () => toggleDropdown('user') }
                variant="ghost"
                size="sm"
                className="flex items-center gap-2 text-gray-300 hover:text-white"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-sm font-bold">
                  { userProfile.avatar }
                </div>
                <span className="hidden lg:block text-sm">{ userProfile.name }</span>
                <ChevronDown className="w-4 h-4" />
              </EnhancedButton>
            </motion.div>

            { /* Mobile Menu Button */ }
            <motion.div
              whileHover={ { scale: 1.05 }}
              whileTap={ { scale: 0.95 }}
              className="md:hidden"
            >
              <EnhancedButton
                onClick={ () => setIsOpen(!isOpen) }
                variant="ghost"
                size="sm"
                icon={ isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" /> }
                tooltip={ isOpen ? 'Close menu' : 'Open menu' }
                className="text-gray-300 hover:text-white"
              />
            </motion.div>
          </div>
        </div>
      </div>

      { /* Dropdown Menus */ }
      <AnimatePresence>
        { activeDropdown === 'user' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={ { opacity: 1, y: 0 }}
            exit={ { opacity: 0, y: -10 }}
            className="absolute right-4 top-16 w-64 bg-gray-900/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl"
          >
            <div className="p-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-lg font-bold">
                  { userProfile.avatar }
                </div>
                <div>
                  <h3 className="text-white font-semibold">{ userProfile.name }</h3>
                  <p className="text-yellow-400 text-sm font-semibold">{ userProfile.tier }</p>
                  <div className="flex items-center gap-1 mt-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-gray-400 text-xs">{ userProfile.status }</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-2">
              { userMenuItems.map((item) => (
                <EnhancedButton
                  key={item.label }
                  onClick={ item.action }
                  variant="ghost"
                  size="sm"
                  icon={ <item.icon className="w-4 h-4" /> }
                  className="w-full justify-start text-gray-300 hover:text-white hover:bg-white/10"
                >
                  { item.label }
                </EnhancedButton>
              ))}
            </div>
          </motion.div>
        )}

        { activeDropdown === 'notifications' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={ { opacity: 1, y: 0 }}
            exit={ { opacity: 0, y: -10 }}
            className="absolute right-4 top-16 w-80 bg-gray-900/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl"
          >
            <div className="p-4 border-b border-white/10">
              <h3 className="text-white font-semibold">Notifications</h3>
            </div>
            <div className="p-4 max-h-64 overflow-y-auto">
              { notifications.length === 0 ? (
                <p className="text-gray-400 text-center py-8">No new notifications</p>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id }
                    className="flex items-start gap-3 p-3 hover:bg-white/5 rounded-lg"
                  >
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2" />
                    <div className="flex-1">
                      <p className="text-white text-sm">{ notification.message }</p>
                      <p className="text-gray-400 text-xs mt-1">{ notification.time }</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}

        { activeDropdown === 'system' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={ { opacity: 1, y: 0 }}
            exit={ { opacity: 0, y: -10 }}
            className="absolute right-4 top-16 w-64 bg-gray-900/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl"
          >
            <div className="p-4 border-b border-white/10">
              <h3 className="text-white font-semibold">System Status</h3>
            </div>
            <div className="p-4">
              { systemMenuItems.map((item) => (
                <EnhancedButton
                  key={item.label }
                  onClick={ item.action }
                  variant="ghost"
                  size="sm"
                  icon={ <item.icon className="w-4 h-4" /> }
                  className="w-full justify-start text-gray-300 hover:text-white hover:bg-white/10"
                >
                  { item.label }
                </EnhancedButton>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      { /* Mobile Menu */ }
      <AnimatePresence>
        { isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={ { opacity: 1, height: 'auto' }}
            exit={ { opacity: 0, height: 0 }}
            className="md:hidden bg-gray-900/95 backdrop-blur-xl border-t border-white/10"
          >
            <div className="px-4 py-6 space-y-4">
              { /* Mobile Search */ }
              <form onSubmit={ handleSearch } className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={ searchQuery }
                  onChange={ (e) => setSearchQuery(e.target.value) }
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
                />
              </form>

              { /* Mobile Navigation */ }
              <div className="space-y-2">
                { navigationItems.map((item) => (
                  <EnhancedButton
                    key={item.label }
                    href={ item.href }
                    variant="ghost"
                    size="lg"
                    icon={ <item.icon className="w-5 h-5" /> }
                    className="w-full justify-start text-gray-300 hover:text-white hover:bg-white/10"
                  >
                    { item.label }
                    { item.badge && (
                      <span className="ml-auto px-2 py-1 text-xs bg-gradient-to-r from-yellow-400 to-orange-500 text-black rounded-full font-bold">
                        {item.badge }
                      </span>
                    )}
                  </EnhancedButton>
                ))}
              </div>

              { /* Mobile User Menu */ }
              <div className="pt-4 border-t border-white/10">
                { userMenuItems.map((item) => (
                  <EnhancedButton
                    key={item.label }
                    onClick={ item.action }
                    variant="ghost"
                    size="lg"
                    icon={ <item.icon className="w-5 h-5" /> }
                    className="w-full justify-start text-gray-300 hover:text-white hover:bg-white/10"
                  >
                    { item.label }
                  </EnhancedButton>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default UltraPremiumNavBar;
