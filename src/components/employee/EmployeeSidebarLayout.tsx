import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { employeePortalAPI } from '../../services/employeePortalAPI';
import { LanguageSwitcher } from '../LanguageSwitcher';
import {
  LayoutDashboard, User, Briefcase, Building2, Trophy,
  MessageSquare, Lock, LogOut, Menu,
  Search,FileText ,MessageCircleMore 
} from 'lucide-react';

export type EmployeeSection =
  | 'overview'
  | 'profile'
  | 'organization'
  | 'searchOrganizations'
  | 'achievements'
  | 'feedback'
  | 'chatbox'
  | 'documents';

interface NavItem {
  id: EmployeeSection;
  label: string;
  icon: any;
}

interface Props {
  activeSection: EmployeeSection;
  employeeName: string;
  employeeDesignation: string;
  children: React.ReactNode;
}

export const EmployeeSidebarLayout = ({
  activeSection,
  employeeName,
  employeeDesignation,
  children,
}: Props) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems: NavItem[] = [
    { id: 'overview', label: t('employeePortal.overview'), icon: LayoutDashboard },
    { id: 'profile', label: t('employeePortal.myProfile'), icon: User },
    { id: 'organization', label: t('employeePortal.organizations'), icon: Building2 },
    { id: 'searchOrganizations', label: t('employeePortal.searchCompany'), icon: Search},
    { id: 'achievements', label: t('employeePortal.achievements'), icon: Trophy },
    { id: 'feedback', label: t('employeePortal.feedback'), icon: MessageSquare },
    { id: 'chatbox', label: t('employeePortal.chatBox'), icon: MessageCircleMore },
    { id: 'documents', label: t('employeePortal.documents'), icon: FileText  }
  ];

  const handleLogout = () => {
    employeePortalAPI.logout();
    navigate('/login');
  };

  const getNavLinkClass = (isActive: boolean) =>
    `w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
      isActive ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
    }`;

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-base font-bold text-gray-900">{employeeName}</p>
            <p className="text-xs text-gray-500">{employeeDesignation}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.id}
              to={`/${item.id}`}
              className={({ isActive }) => getNavLinkClass(isActive)}
              onClick={() => setSidebarOpen(false)}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="px-3 py-4 border-t border-gray-100 space-y-1">
        <LanguageSwitcher variant="sidebar" />
        <button
          onClick={() => navigate('/change-password')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          <Lock className="w-5 h-5" />
          <span>{t('employeePortal.changePassword')}</span>
        </button>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>{t('employeePortal.logout')}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-gray-200 flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="absolute left-0 top-0 h-full w-72 bg-white shadow-xl z-50">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Top Bar */}
        <header className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-gray-100"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
            <span className="font-bold text-gray-900">EmployMe</span>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher variant="topbar" />
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg hover:bg-gray-100 text-red-600"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};
