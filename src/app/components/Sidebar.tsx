import { useState } from 'react';
import { 
  LayoutGrid, 
  Users, 
  UserCheck, 
  BarChart3, 
  Calendar, 
  Bell, 
  Settings, 
  ChevronLeft,
  Heart,
  LogOut,
  User,
  Shield,
  HelpCircle,
  ChevronDown
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface SidebarProps {
  activeSection?: string;
  onNavigate?: (section: string) => void;
}

export function Sidebar({ activeSection = 'overview', onNavigate }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { t } = useLanguage();

  const mainMenuItems = [
    { id: 'overview',      label: t('nav.overview'),      icon: LayoutGrid },
    { id: 'patients',      label: t('nav.patients'),      icon: Users },
    { id: 'staff',         label: t('nav.staff'),         icon: UserCheck },
    { id: 'analytics',     label: t('nav.analytics'),     icon: BarChart3 },
    { id: 'appointments',  label: t('nav.appointments'),  icon: Calendar },
  ];

  const systemItems = [
    { id: 'alerts',    label: t('nav.alerts'),    icon: Bell, badge: 4 },
    { id: 'settings',  label: t('nav.settings'),  icon: Settings },
  ];

  const handleNavClick = (id: string) => {
    if (onNavigate) {
      onNavigate(id);
    }
  };

  const userMenuItems = [
    { id: 'profile',  label: t('sidebar.myProfile'),       icon: User },
    { id: 'account',  label: t('sidebar.accountSettings'), icon: Settings },
    { id: 'help',     label: t('sidebar.helpSupport'),     icon: HelpCircle },
    { id: 'logout',   label: t('sidebar.logout'),          icon: LogOut, isDanger: true },
  ];

  const handleUserMenuClick = (id: string) => {
    setShowUserMenu(false);
    // Handle different menu actions
    if (id === 'logout') {
      console.log('Logging out...');
      // Add logout logic here
    } else {
      console.log(`Navigating to ${id}`);
      // Add navigation logic here
    }
  };

  return (
    <div 
      className={`h-screen bg-[#2B4C8F] text-white flex flex-col transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-72'
      }`}
    >
      {/* Header - Sticky */}
      <div className="sticky top-0 z-10 bg-[#2B4C8F] p-6 flex items-center justify-between border-b border-blue-700">
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-cyan-400 rounded-xl flex items-center justify-center">
              <Heart className="w-7 h-7 text-white" fill="white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">CareOps</h1>
              <p className="text-sm text-blue-300">{t('sidebar.analyticsDashboard')}</p>
            </div>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 hover:bg-blue-700 rounded-lg transition-colors"
        >
          <ChevronLeft 
            className={`w-5 h-5 transition-transform ${isCollapsed ? 'rotate-180' : ''}`} 
          />
        </button>
      </div>

      {/* Main Menu - Scrollable */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        {!isCollapsed && (
          <p className="text-xs font-semibold text-blue-300 mb-4 px-3">{t('nav.mainMenu')}</p>
        )}
        <nav className="space-y-2">
          {mainMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'text-blue-100 hover:bg-blue-700/50'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && <span className="text-base">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* System Section */}
        <div className="mt-8">
          {!isCollapsed && (
            <p className="text-xs font-semibold text-blue-300 mb-4 px-3">{t('nav.system')}</p>
          )}
          <nav className="space-y-2">
            {systemItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-lg' 
                      : 'text-blue-100 hover:bg-blue-700/50'
                  }`}
                >
                  <div className="relative">
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {item.badge && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  {!isCollapsed && <span className="text-base">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* User Profile with Dropdown */}
      <div className="p-4 border-t border-blue-700 relative">
        <button
          onClick={() => setShowUserMenu(!showUserMenu)}
          className="w-full flex items-center gap-3 hover:bg-blue-700/50 p-2 rounded-xl transition-all"
        >
          <div className="w-10 h-10 bg-cyan-400 rounded-full flex items-center justify-center font-bold text-blue-900 flex-shrink-0">
            AD
          </div>
          {!isCollapsed && (
            <>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-semibold truncate">{t('sidebar.adminUser')}</p>
                <p className="text-xs text-blue-300 truncate">{t('sidebar.superAdmin')}</p>
              </div>
              <ChevronDown 
                className={`w-4 h-4 text-blue-300 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} 
              />
            </>
          )}
        </button>

        {/* User Dropdown Menu */}
        {showUserMenu && !isCollapsed && (
          <div className="absolute bottom-full left-4 right-4 mb-2 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50">
            {/* User Info Header */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-4 text-white">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center font-bold border-2 border-white">
                  AD
                </div>
                <div>
                  <p className="font-semibold">{t('sidebar.adminUser')}</p>
                  <p className="text-xs text-blue-100">admin@careops.com</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span className="text-xs font-medium">{t('sidebar.superAdminAccess')}</span>
              </div>
            </div>

            {/* Menu Items */}
            <div className="py-2">
              {userMenuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleUserMenuClick(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                      item.isDanger 
                        ? 'text-red-600 hover:bg-red-50' 
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}