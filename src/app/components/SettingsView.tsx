import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useState } from 'react';
import { Settings, Sun, Moon, Monitor, Type, User, Globe } from 'lucide-react';
import { useLanguage, Language } from '../contexts/LanguageContext';
import { toast } from 'sonner';

type Theme = 'light' | 'dark' | 'auto';
type FontSize = 'small' | 'medium' | 'large';

const languageOptions: { code: Language; name: string; nativeName: string }[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
];

interface SettingsViewProps {
  totalBeds: number;
  occupiedBeds: number;
  occupancyRate: number;
  onUpdateBeds: (newTotal: number) => void;
}

export function SettingsView({ totalBeds, occupiedBeds, occupancyRate, onUpdateBeds }: SettingsViewProps) {
  const { language, setLanguage, t } = useLanguage();
  const [theme, setTheme] = useState<Theme>('light');
  const [fontSize, setFontSize] = useState<FontSize>('medium');
  const [userInfo, setUserInfo] = useState({
    name: 'Admin User',
    email: 'admin@careops.com',
    role: 'System Administrator',
  });
  const [editingUser, setEditingUser] = useState(false);

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    // Apply theme to document
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (newTheme === 'light') {
      document.documentElement.classList.remove('dark');
    }
    toast.success(`Theme changed to ${newTheme}`);
  };

  const handleFontSizeChange = (newSize: FontSize) => {
    setFontSize(newSize);
    // Apply font size to document
    const root = document.documentElement;
    switch (newSize) {
      case 'small':
        root.style.fontSize = '14px';
        break;
      case 'medium':
        root.style.fontSize = '16px';
        break;
      case 'large':
        root.style.fontSize = '18px';
        break;
    }
    toast.success(`Font size changed to ${newSize}`);
  };

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    toast.success(`Language changed to ${languageOptions.find(l => l.code === newLang)?.nativeName}`);
  };

  const handleSaveUserInfo = () => {
    setEditingUser(false);
    toast.success('User information updated successfully');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('settings.title')}</h1>
        <p className="text-gray-600">{t('settings.subtitle')}</p>
      </div>

      {/* Theme Settings */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Sun className="h-5 w-5 text-blue-600" />
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{t('settings.theme')}</h2>
            <p className="text-sm text-gray-600">Choose your preferred theme</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Button
            variant={theme === 'light' ? 'default' : 'outline'}
            className="h-20 flex flex-col items-center justify-center gap-2"
            onClick={() => handleThemeChange('light')}
          >
            <Sun className="h-5 w-5" />
            <span>{t('settings.theme.light')}</span>
          </Button>
          <Button
            variant={theme === 'dark' ? 'default' : 'outline'}
            className="h-20 flex flex-col items-center justify-center gap-2"
            onClick={() => handleThemeChange('dark')}
          >
            <Moon className="h-5 w-5" />
            <span>{t('settings.theme.dark')}</span>
          </Button>
          <Button
            variant={theme === 'auto' ? 'default' : 'outline'}
            className="h-20 flex flex-col items-center justify-center gap-2"
            onClick={() => handleThemeChange('auto')}
          >
            <Monitor className="h-5 w-5" />
            <span>{t('settings.theme.auto')}</span>
          </Button>
        </div>
      </Card>

      {/* Font Size Settings */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Type className="h-5 w-5 text-blue-600" />
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{t('settings.fontSize')}</h2>
            <p className="text-sm text-gray-600">Adjust text size for better readability</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Button
            variant={fontSize === 'small' ? 'default' : 'outline'}
            className="h-16 text-sm"
            onClick={() => handleFontSizeChange('small')}
          >
            {t('settings.fontSize.small')}
          </Button>
          <Button
            variant={fontSize === 'medium' ? 'default' : 'outline'}
            className="h-16 text-base"
            onClick={() => handleFontSizeChange('medium')}
          >
            {t('settings.fontSize.medium')}
          </Button>
          <Button
            variant={fontSize === 'large' ? 'default' : 'outline'}
            className="h-16 text-lg"
            onClick={() => handleFontSizeChange('large')}
          >
            {t('settings.fontSize.large')}
          </Button>
        </div>
      </Card>

      {/* Language Settings */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Globe className="h-5 w-5 text-blue-600" />
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{t('settings.language')}</h2>
            <p className="text-sm text-gray-600">Select your preferred language</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {languageOptions.map((lang) => (
            <Button
              key={lang.code}
              variant={language === lang.code ? 'default' : 'outline'}
              className="h-16 flex flex-col items-center justify-center gap-1"
              onClick={() => handleLanguageChange(lang.code)}
            >
              <span className="font-semibold">{lang.nativeName}</span>
              <span className="text-xs opacity-70">{lang.name}</span>
            </Button>
          ))}
        </div>
      </Card>

      {/* User Information Settings */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-blue-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{t('settings.userInfo')}</h2>
              <p className="text-sm text-gray-600">Manage your account details</p>
            </div>
          </div>
          {!editingUser && (
            <Button
              onClick={() => setEditingUser(true)}
              variant="outline"
              size="sm"
            >
              {t('common.edit')}
            </Button>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="name">{t('settings.userInfo.name')}</Label>
            <Input
              id="name"
              value={userInfo.name}
              onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
              disabled={!editingUser}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="email">{t('settings.userInfo.email')}</Label>
            <Input
              id="email"
              type="email"
              value={userInfo.email}
              onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
              disabled={!editingUser}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="role">{t('settings.userInfo.role')}</Label>
            <Input
              id="role"
              value={userInfo.role}
              onChange={(e) => setUserInfo({ ...userInfo, role: e.target.value })}
              disabled={!editingUser}
              className="mt-1"
            />
          </div>

          {editingUser && (
            <div className="flex gap-2 pt-2">
              <Button
                onClick={handleSaveUserInfo}
                className="flex-1"
              >
                {t('settings.save')}
              </Button>
              <Button
                onClick={() => setEditingUser(false)}
                variant="outline"
                className="flex-1"
              >
                {t('settings.cancel')}
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* System Information */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <div className="flex items-center gap-3 mb-4">
          <Settings className="h-5 w-5 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-900">System Information</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Version:</span>
            <span className="font-semibold">CareOps v2.5.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Last Updated:</span>
            <span className="font-semibold">March 6, 2026</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Database Status:</span>
            <span className="font-semibold text-green-600">Connected</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Active Users:</span>
            <span className="font-semibold">24</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Total Beds:</span>
            <span className="font-semibold">{totalBeds}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Occupied Beds:</span>
            <span className="font-semibold">{occupiedBeds}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Occupancy Rate:</span>
            <span className={`font-semibold ${occupancyRate > 90 ? 'text-red-600' : occupancyRate > 80 ? 'text-yellow-600' : 'text-green-600'}`}>
              {occupancyRate.toFixed(1)}%
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}