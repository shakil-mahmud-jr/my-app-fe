import React, { useState } from 'react';
import {
    FaUser,
    FaShieldAlt,
    FaBell,
    FaGlobe,
    FaCreditCard,
    FaFileInvoice,
    FaCog,
    FaSave,
    FaUndo,
    FaKey,
    FaEnvelope,
    FaLock,
    FaMoon,
    FaSun,
    FaCloud,
    FaDesktop,
    FaMobileAlt,
    FaChartLine,
    FaDatabase,
    FaTrash,
    FaCheckCircle,
    FaChevronRight,
    FaTimes,
    FaExclamationTriangle
} from 'react-icons/fa';

const SettingsPage = () => {
    const [activeTab, setActiveTab] = useState('profile');
    const [saving, setSaving] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const [profileData, setProfileData] = useState({
        fullName: 'John Smith',
        email: 'john@tradefow.global',
        companyName: 'Global Trade Co.',
        phone: '+1 (234) 567-8900',
        whatsapp: '+1 (234) 567-8900',
        role: 'Global Operations Manager',
        address: '123 Trade Street, New York, NY 10001',
        website: 'www.globaltradeco.com',
        timezone: 'America/New_York',
        bio: 'Specializing in international trade with 15+ years of experience in global supply chain management.'
    });

    const [securityData, setSecurityData] = useState({
        twoFactorEnabled: true,
        loginAlerts: true,
        sessionTimeout: 30,
        passwordLastChanged: '2024-11-15'
    });

    const [notificationSettings, setNotificationSettings] = useState({
        emailNotifications: {
            newOrders: true,
            shipmentUpdates: true,
            priceChanges: true,
            systemAlerts: true,
            marketing: false
        },
        pushNotifications: {
            urgentAlerts: true,
            shipmentDelays: true,
            newMessages: true
        },
        smsNotifications: {
            urgentAlerts: true,
            customsClearance: false
        },
        frequency: 'realtime'
    });

    const [preferences, setPreferences] = useState({
        language: 'en',
        currency: 'USD',
        dateFormat: 'MM/DD/YYYY',
        numberFormat: '1,234.56',
        timeFormat: '12h',
        theme: 'dark',
        dashboardView: 'compact',
        defaultCountry: 'United States'
    });

    const [billingData, setBillingData] = useState({
        plan: 'Premium',
        nextBillingDate: '2024-12-15',
        paymentMethod: {
            type: 'visa',
            last4: '4242',
            expiry: '12/25'
        },
        billingAddress: '123 Trade Street, New York, NY 10001',
        invoiceEmails: 'billing@tradefow.global',
        autoRenew: true
    });

    const [apiSettings, setApiSettings] = useState({
        apiKey: 'sk_live_••••••••••••••••••••••••',
        webhookUrl: 'https://yourcompany.com/webhooks/tradefow',
        rateLimit: '1000/hour',
        enabledIntegrations: ['ERP', 'Shipping', 'Customs', 'Accounting']
    });

    const handleSave = () => {
        setSaving(true);
        setTimeout(() => {
            setSaving(false);
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 3000);
        }, 1500);
    };

    const handleReset = () => {
        // Reset to original values
        setProfileData({
            fullName: 'John Smith',
            email: 'john@tradefow.global',
            companyName: 'Global Trade Co.',
            phone: '+1 (234) 567-8900',
            whatsapp: '+1 (234) 567-8900',
            role: 'Global Operations Manager',
            address: '123 Trade Street, New York, NY 10001',
            website: 'www.globaltradeco.com',
            timezone: 'America/New_York',
            bio: 'Specializing in international trade with 15+ years of experience in global supply chain management.'
        });
    };

    const tabs = [
        { id: 'profile', label: 'Profile', icon: <FaUser /> },
        { id: 'security', label: 'Security', icon: <FaShieldAlt /> },
        { id: 'notifications', label: 'Notifications', icon: <FaBell /> },
        { id: 'preferences', label: 'Preferences', icon: <FaGlobe /> },
        { id: 'billing', label: 'Billing', icon: <FaCreditCard /> },
        { id: 'api', label: 'API & Integrations', icon: <FaCog /> }
    ];

    const renderProfileTab = () => (
        <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h3 className="text-2xl font-bold text-white">Profile Information</h3>
                        <p className="text-gray-400">Update your personal and company details</p>
                    </div>
                    <div className="relative">
                        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-white/10 flex items-center justify-center">
                            <FaUser className="text-4xl text-cyan-400" />
                        </div>
                        <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
                            <span className="text-sm">📷</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                        <input
                            type="text"
                            value={profileData.fullName}
                            onChange={(e) => setProfileData({...profileData, fullName: e.target.value})}
                            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Email Address *</label>
                        <input
                            type="email"
                            value={profileData.email}
                            onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Company Name *</label>
                        <input
                            type="text"
                            value={profileData.companyName}
                            onChange={(e) => setProfileData({...profileData, companyName: e.target.value})}
                            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                        <input
                            type="tel"
                            value={profileData.phone}
                            onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">WhatsApp Number</label>
                        <input
                            type="tel"
                            value={profileData.whatsapp}
                            onChange={(e) => setProfileData({...profileData, whatsapp: e.target.value})}
                            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Timezone</label>
                        <select
                            value={profileData.timezone}
                            onChange={(e) => setProfileData({...profileData, timezone: e.target.value})}
                            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        >
                            <option value="America/New_York">Eastern Time (ET)</option>
                            <option value="America/Chicago">Central Time (CT)</option>
                            <option value="America/Denver">Mountain Time (MT)</option>
                            <option value="America/Los_Angeles">Pacific Time (PT)</option>
                            <option value="Europe/London">GMT (London)</option>
                            <option value="Europe/Berlin">CET (Berlin)</option>
                            <option value="Asia/Dubai">GST (Dubai)</option>
                            <option value="Asia/Singapore">SGT (Singapore)</option>
                        </select>
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-300 mb-2">Address</label>
                        <textarea
                            value={profileData.address}
                            onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                            rows="3"
                            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 resize-none"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-300 mb-2">Bio / Description</label>
                        <textarea
                            value={profileData.bio}
                            onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                            rows="4"
                            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 resize-none"
                        />
                    </div>
                </div>
            </div>
        </div>
    );

    const renderSecurityTab = () => (
        <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-white mb-8">Security Settings</h3>

                <div className="space-y-6">
                    <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                                    <FaKey className="text-cyan-400" />
                                    Change Password
                                </h4>
                                <p className="text-gray-400 text-sm">Last changed: {securityData.passwordLastChanged}</p>
                            </div>
                            <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
                                Change Password
                            </button>
                        </div>
                    </div>

                    <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                                    <FaShieldAlt className="text-green-400" />
                                    Two-Factor Authentication
                                </h4>
                                <p className="text-gray-400 text-sm">Add an extra layer of security to your account</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={securityData.twoFactorEnabled}
                                    onChange={() => setSecurityData({...securityData, twoFactorEnabled: !securityData.twoFactorEnabled})}
                                    className="sr-only peer"
                                />
                                <div className="w-12 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r from-green-500 to-emerald-600"></div>
                            </label>
                        </div>
                        {securityData.twoFactorEnabled && (
                            <div className="mt-4 p-4 bg-gradient-to-r from-green-500/10 to-emerald-600/10 border border-green-500/30 rounded-xl">
                                <p className="text-green-400 text-sm">✓ Two-factor authentication is enabled via Google Authenticator</p>
                            </div>
                        )}
                    </div>

                    <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                                    <FaBell className="text-amber-400" />
                                    Login Alerts
                                </h4>
                                <p className="text-gray-400 text-sm">Get notified of new sign-ins from unknown devices</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={securityData.loginAlerts}
                                    onChange={() => setSecurityData({...securityData, loginAlerts: !securityData.loginAlerts})}
                                    className="sr-only peer"
                                />
                                <div className="w-12 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r from-amber-500 to-orange-600"></div>
                            </label>
                        </div>
                    </div>

                    <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                        <h4 className="text-lg font-bold text-white mb-4">Session Settings</h4>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Auto-logout after inactivity (minutes)</label>
                                <select
                                    value={securityData.sessionTimeout}
                                    onChange={(e) => setSecurityData({...securityData, sessionTimeout: parseInt(e.target.value)})}
                                    className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                                >
                                    <option value="15">15 minutes</option>
                                    <option value="30">30 minutes</option>
                                    <option value="60">1 hour</option>
                                    <option value="120">2 hours</option>
                                    <option value="0">Never (not recommended)</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 bg-gradient-to-r from-red-500/10 to-pink-600/10 border border-red-500/30 rounded-2xl">
                        <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <FaExclamationTriangle className="text-red-400" />
                            Danger Zone
                        </h4>
                        <div className="space-y-4">
                            <button className="w-full px-4 py-3 bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl hover:bg-red-500/30 transition-all duration-300 flex items-center justify-between group">
                                <span>Delete Account</span>
                                <FaChevronRight className="text-red-400 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="w-full px-4 py-3 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-xl hover:bg-amber-500/30 transition-all duration-300 flex items-center justify-between group">
                                <span>Export All Data</span>
                                <FaDatabase className="text-amber-400" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderNotificationsTab = () => (
        <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-white mb-8">Notification Preferences</h3>

                <div className="space-y-8">
                    <div>
                        <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <FaEnvelope className="text-blue-400" />
                            Email Notifications
                        </h4>
                        <div className="space-y-3">
                            {Object.entries(notificationSettings.emailNotifications).map(([key, value]) => (
                                <label key={key} className="flex items-center justify-between p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300">
                                    <div>
                                        <span className="text-white capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                                        <p className="text-gray-400 text-sm">Receive email alerts for {key}</p>
                                    </div>
                                    <input
                                        type="checkbox"
                                        checked={value}
                                        onChange={() => setNotificationSettings({
                                            ...notificationSettings,
                                            emailNotifications: {...notificationSettings.emailNotifications, [key]: !value}
                                        })}
                                        className="w-5 h-5 text-cyan-500 bg-gray-700 border-gray-600 rounded focus:ring-cyan-500 focus:ring-2"
                                    />
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <FaBell className="text-purple-400" />
                            Push Notifications
                        </h4>
                        <div className="space-y-3">
                            {Object.entries(notificationSettings.pushNotifications).map(([key, value]) => (
                                <label key={key} className="flex items-center justify-between p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300">
                                    <div>
                                        <span className="text-white capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                                        <p className="text-gray-400 text-sm">Browser notifications for {key}</p>
                                    </div>
                                    <input
                                        type="checkbox"
                                        checked={value}
                                        onChange={() => setNotificationSettings({
                                            ...notificationSettings,
                                            pushNotifications: {...notificationSettings.pushNotifications, [key]: !value}
                                        })}
                                        className="w-5 h-5 text-purple-500 bg-gray-700 border-gray-600 rounded focus:ring-purple-500 focus:ring-2"
                                    />
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold text-white mb-4">Notification Frequency</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {['realtime', 'daily', 'weekly'].map((frequency) => (
                                <label key={frequency} className="relative">
                                    <input
                                        type="radio"
                                        name="frequency"
                                        checked={notificationSettings.frequency === frequency}
                                        onChange={() => setNotificationSettings({...notificationSettings, frequency})}
                                        className="sr-only peer"
                                    />
                                    <div className="p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-center cursor-pointer hover:bg-white/10 peer-checked:border-cyan-500/50 peer-checked:bg-cyan-500/10 transition-all duration-300">
                                        <div className="text-white font-medium capitalize mb-2">{frequency}</div>
                                        <div className="text-gray-400 text-sm">
                                            {frequency === 'realtime' && 'Instant notifications'}
                                            {frequency === 'daily' && 'Daily digest'}
                                            {frequency === 'weekly' && 'Weekly summary'}
                                        </div>
                                    </div>
                                    <div className="absolute top-2 right-2 w-4 h-4 border-2 border-white/20 rounded-full peer-checked:border-cyan-500 peer-checked:bg-cyan-500 flex items-center justify-center">
                                        <FaCheckCircle className="text-white text-xs hidden peer-checked:block" />
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderPreferencesTab = () => (
        <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-white mb-8">Preferences</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Language</label>
                        <select
                            value={preferences.language}
                            onChange={(e) => setPreferences({...preferences, language: e.target.value})}
                            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        >
                            <option value="en">English</option>
                            <option value="es">Spanish</option>
                            <option value="fr">French</option>
                            <option value="de">German</option>
                            <option value="zh">Chinese</option>
                            <option value="ar">Arabic</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Currency</label>
                        <select
                            value={preferences.currency}
                            onChange={(e) => setPreferences({...preferences, currency: e.target.value})}
                            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        >
                            <option value="USD">US Dollar (USD)</option>
                            <option value="EUR">Euro (EUR)</option>
                            <option value="GBP">British Pound (GBP)</option>
                            <option value="CNY">Chinese Yuan (CNY)</option>
                            <option value="JPY">Japanese Yen (JPY)</option>
                            <option value="AED">UAE Dirham (AED)</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Date Format</label>
                        <select
                            value={preferences.dateFormat}
                            onChange={(e) => setPreferences({...preferences, dateFormat: e.target.value})}
                            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        >
                            <option value="MM/DD/YYYY">MM/DD/YYYY (US)</option>
                            <option value="DD/MM/YYYY">DD/MM/YYYY (EU)</option>
                            <option value="YYYY-MM-DD">YYYY-MM-DD (ISO)</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Number Format</label>
                        <select
                            value={preferences.numberFormat}
                            onChange={(e) => setPreferences({...preferences, numberFormat: e.target.value})}
                            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        >
                            <option value="1,234.56">1,234.56 (US)</option>
                            <option value="1.234,56">1.234,56 (EU)</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Default Country</label>
                        <select
                            value={preferences.defaultCountry}
                            onChange={(e) => setPreferences({...preferences, defaultCountry: e.target.value})}
                            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        >
                            <option value="United States">United States</option>
                            <option value="Canada">Canada</option>
                            <option value="United Kingdom">United Kingdom</option>
                            <option value="Germany">Germany</option>
                            <option value="United Arab Emirates">United Arab Emirates</option>
                            <option value="Singapore">Singapore</option>
                            <option value="China">China</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Dashboard View</label>
                        <select
                            value={preferences.dashboardView}
                            onChange={(e) => setPreferences({...preferences, dashboardView: e.target.value})}
                            className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        >
                            <option value="compact">Compact</option>
                            <option value="detailed">Detailed</option>
                            <option value="overview">Overview</option>
                        </select>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="text-lg font-bold text-white mb-4">Theme Settings</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <label className="relative">
                                <input
                                    type="radio"
                                    name="theme"
                                    checked={preferences.theme === 'dark'}
                                    onChange={() => setPreferences({...preferences, theme: 'dark'})}
                                    className="sr-only peer"
                                />
                                <div className="p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-center cursor-pointer hover:bg-white/10 peer-checked:border-cyan-500/50 peer-checked:bg-cyan-500/10 transition-all duration-300">
                                    <FaMoon className="text-2xl text-white mx-auto mb-2" />
                                    <div className="text-white font-medium">Dark</div>
                                    <div className="text-gray-400 text-sm">Default theme</div>
                                </div>
                                <div className="absolute top-2 right-2 w-4 h-4 border-2 border-white/20 rounded-full peer-checked:border-cyan-500 peer-checked:bg-cyan-500 flex items-center justify-center">
                                    <FaCheckCircle className="text-white text-xs hidden peer-checked:block" />
                                </div>
                            </label>

                            <label className="relative">
                                <input
                                    type="radio"
                                    name="theme"
                                    checked={preferences.theme === 'light'}
                                    onChange={() => setPreferences({...preferences, theme: 'light'})}
                                    className="sr-only peer"
                                />
                                <div className="p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-center cursor-pointer hover:bg-white/10 peer-checked:border-cyan-500/50 peer-checked:bg-cyan-500/10 transition-all duration-300">
                                    <FaSun className="text-2xl text-yellow-400 mx-auto mb-2" />
                                    <div className="text-white font-medium">Light</div>
                                    <div className="text-gray-400 text-sm">Light mode</div>
                                </div>
                                <div className="absolute top-2 right-2 w-4 h-4 border-2 border-white/20 rounded-full peer-checked:border-cyan-500 peer-checked:bg-cyan-500 flex items-center justify-center">
                                    <FaCheckCircle className="text-white text-xs hidden peer-checked:block" />
                                </div>
                            </label>

                            <label className="relative">
                                <input
                                    type="radio"
                                    name="theme"
                                    checked={preferences.theme === 'auto'}
                                    onChange={() => setPreferences({...preferences, theme: 'auto'})}
                                    className="sr-only peer"
                                />
                                <div className="p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-center cursor-pointer hover:bg-white/10 peer-checked:border-cyan-500/50 peer-checked:bg-cyan-500/10 transition-all duration-300">
                                    <FaDesktop className="text-2xl text-blue-400 mx-auto mb-2" />
                                    <div className="text-white font-medium">Auto</div>
                                    <div className="text-gray-400 text-sm">System preference</div>
                                </div>
                                <div className="absolute top-2 right-2 w-4 h-4 border-2 border-white/20 rounded-full peer-checked:border-cyan-500 peer-checked:bg-cyan-500 flex items-center justify-center">
                                    <FaCheckCircle className="text-white text-xs hidden peer-checked:block" />
                                </div>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderBillingTab = () => (
        <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-white mb-8">Billing & Subscription</h3>

                <div className="space-y-6">
                    <div className="p-6 bg-gradient-to-r from-blue-500/10 to-purple-600/10 border border-blue-500/30 rounded-2xl">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h4 className="text-lg font-bold text-white">Current Plan</h4>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="text-3xl font-bold text-white">{billingData.plan}</span>
                                    <span className="px-3 py-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs rounded-full">Active</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-gray-400 text-sm">Next billing</div>
                                <div className="text-white font-medium">{billingData.nextBillingDate}</div>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
                                Upgrade Plan
                            </button>
                            <button className="px-4 py-2 border border-white/30 text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-300">
                                View Usage
                            </button>
                        </div>
                    </div>

                    <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                        <h4 className="text-lg font-bold text-white mb-4">Payment Method</h4>
                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-indigo-700 rounded flex items-center justify-center">
                                    <FaCreditCard className="text-white" />
                                </div>
                                <div>
                                    <div className="text-white font-medium">•••• •••• •••• {billingData.paymentMethod.last4}</div>
                                    <div className="text-gray-400 text-sm">Expires {billingData.paymentMethod.expiry}</div>
                                </div>
                            </div>
                            <button className="px-4 py-2 border border-white/30 text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-300">
                                Change
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                            <h4 className="text-lg font-bold text-white mb-4">Billing Address</h4>
                            <p className="text-gray-300 mb-4">{billingData.billingAddress}</p>
                            <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors">
                                Update Address →
                            </button>
                        </div>

                        <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                            <h4 className="text-lg font-bold text-white mb-4">Invoice Settings</h4>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-300">Email invoices to</span>
                                    <span className="text-white font-medium">{billingData.invoiceEmails}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-300">Auto-renew subscription</span>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={billingData.autoRenew}
                                            onChange={() => setBillingData({...billingData, autoRenew: !billingData.autoRenew})}
                                            className="sr-only peer"
                                        />
                                        <div className="w-12 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r from-green-500 to-emerald-600"></div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                        <h4 className="text-lg font-bold text-white mb-4">Billing History</h4>
                        <div className="space-y-3">
                            {['Dec 15, 2024', 'Nov 15, 2024', 'Oct 15, 2024'].map((date, index) => (
                                <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                                    <div>
                                        <div className="text-white font-medium">Invoice #{20241200 + index}</div>
                                        <div className="text-gray-400 text-sm">{date}</div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <div className="text-white font-medium">$499.00</div>
                                            <div className="text-green-400 text-sm">Paid</div>
                                        </div>
                                        <button className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300">
                                            <FaFileInvoice />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderApiTab = () => (
        <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-white mb-8">API & Integrations</h3>

                <div className="space-y-6">
                    <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                        <h4 className="text-lg font-bold text-white mb-4">API Key</h4>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="flex-1 p-4 bg-gray-900/50 rounded-xl border border-white/10 font-mono text-gray-300">
                                {apiSettings.apiKey}
                            </div>
                            <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
                                Regenerate
                            </button>
                        </div>
                        <p className="text-gray-400 text-sm">Keep your API key secure. Do not share it publicly.</p>
                    </div>

                    <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                        <h4 className="text-lg font-bold text-white mb-4">Webhook URL</h4>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="flex-1 p-4 bg-gray-900/50 rounded-xl border border-white/10 font-mono text-gray-300">
                                {apiSettings.webhookUrl}
                            </div>
                            <button className="px-4 py-2 border border-white/30 text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-300">
                                Test
                            </button>
                        </div>
                        <p className="text-gray-400 text-sm">URL to receive webhook notifications</p>
                    </div>

                    <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                        <h4 className="text-lg font-bold text-white mb-4">Rate Limits</h4>
                        <div className="p-4 bg-gray-900/50 rounded-xl border border-white/10">
                            <div className="text-white font-medium">{apiSettings.rateLimit}</div>
                            <p className="text-gray-400 text-sm">API requests per hour</p>
                        </div>
                    </div>

                    <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                        <h4 className="text-lg font-bold text-white mb-4">Active Integrations</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {apiSettings.enabledIntegrations.map((integration) => (
                                <div key={integration} className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-lg flex items-center justify-center">
                                            <FaChartLine className="text-blue-400" />
                                        </div>
                                        <div>
                                            <div className="text-white font-medium">{integration}</div>
                                            <div className="text-gray-400 text-sm">Active</div>
                                        </div>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={true}
                                            className="sr-only peer"
                                            readOnly
                                        />
                                        <div className="w-12 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r from-green-500 to-emerald-600"></div>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
            {/* Header */}
            <div className="py-8 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-4xl font-bold text-white">Settings</h1>
                            <p className="text-gray-400 mt-2">Manage your account preferences and configurations</p>
                        </div>

                        {/* Success Message */}
                        {showSuccess && (
                            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl shadow-2xl border border-green-400/30 backdrop-blur-sm animate-slideIn flex items-center gap-3">
                                <FaCheckCircle className="text-xl" />
                                <span className="font-medium">Settings saved successfully!</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 pb-12">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar */}
                    <div className="lg:w-1/4">
                        <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl p-6 sticky top-6">
                            <div className="mb-8">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                                        <FaCog className="text-white text-xl" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-white">Configuration</h2>
                                        <p className="text-gray-400 text-sm">Manage your preferences</p>
                                    </div>
                                </div>
                            </div>

                            <nav className="space-y-2">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-300 ${
                                            activeTab === tab.id
                                                ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 text-white'
                                                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                                        }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`text-lg ${activeTab === tab.id ? 'text-cyan-400' : 'text-gray-500'}`}>
                                                {tab.icon}
                                            </div>
                                            <span className="font-medium">{tab.label}</span>
                                        </div>
                                        <FaChevronRight className="text-sm" />
                                    </button>
                                ))}
                            </nav>

                            <div className="mt-8 pt-6 border-t border-white/10">
                                <div className="p-4 bg-gradient-to-r from-blue-500/10 to-purple-600/10 rounded-xl border border-blue-500/30">
                                    <h4 className="text-sm font-bold text-white mb-2">Need Help?</h4>
                                    <p className="text-gray-400 text-sm mb-3">Check our documentation or contact support</p>
                                    <button className="w-full py-2 text-sm border border-white/30 text-white rounded-lg hover:bg-white/10 transition-all duration-300">
                                        Get Support
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:w-3/4">
                        {/* Current Tab Content */}
                        {activeTab === 'profile' && renderProfileTab()}
                        {activeTab === 'security' && renderSecurityTab()}
                        {activeTab === 'notifications' && renderNotificationsTab()}
                        {activeTab === 'preferences' && renderPreferencesTab()}
                        {activeTab === 'billing' && renderBillingTab()}
                        {activeTab === 'api' && renderApiTab()}

                        {/* Save/Reset Buttons */}
                        <div className="mt-8 flex justify-end gap-4">
                            <button
                                onClick={handleReset}
                                className="px-6 py-3 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
                            >
                                <FaUndo />
                                Reset
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className={`px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2 ${
                                    saving ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                            >
                                {saving ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <FaSave />
                                        Save Changes
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Custom Animations */}
            <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
        </div>
    );
};

export default SettingsPage;