import { useState } from 'react';
<<<<<<< HEAD
import { useNavigate } from 'react-router-dom';
=======
import { NavLink, useNavigate } from 'react-router-dom';
>>>>>>> main
import { useTranslation } from 'react-i18next';
import { employeePortalAPI } from '../../services/employeePortalAPI';
import { LanguageSwitcher } from '../LanguageSwitcher';
import {
  LayoutDashboard, User, Briefcase, Building2, Trophy,
<<<<<<< HEAD
  MessageSquare, Lock, LogOut, Menu, ChevronDown, ChevronRight, FolderOpen
=======
  MessageSquare, Lock, LogOut, Menu, ChevronDown, ChevronRight,
  Search
>>>>>>> main
} from 'lucide-react';

export type EmployeeSection =
  | 'overview'
<<<<<<< HEAD
  | 'basic-profile'
  | 'professional-profile'
  | 'current-org'
  | 'previous-org'
  | 'achievements'
  | 'documents'
  | 'feedback';

interface NavItem {
  id: EmployeeSection | string;
  label: string;
  icon: any;
  children?: { id: EmployeeSection; label: string }[];
=======
  | 'profile'
  | 'organization'
  | 'searchOrganizations'
  | 'achievements'
  | 'feedback';

interface NavItem {
  id: EmployeeSection;
  label: string;
  icon: any;
>>>>>>> main
}

interface Props {
  activeSection: EmployeeSection;
<<<<<<< HEAD
  onSectionChange: (section: EmployeeSection) => void;
=======
>>>>>>> main
  employeeName: string;
  employeeDesignation: string;
  children: React.ReactNode;
}

export const EmployeeSidebarLayout = ({
  activeSection,
<<<<<<< HEAD
  onSectionChange,
=======
>>>>>>> main
  employeeName,
  employeeDesignation,
  children,
}: Props) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
<<<<<<< HEAD
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['profile', 'organizations']);

  const navItems: NavItem[] = [
    { id: 'overview', label: t('employeePortal.overview'), icon: LayoutDashboard },
    {
      id: 'profile',
      label: t('employeePortal.myProfile'),
      icon: User,
      children: [
        { id: 'basic-profile', label: t('employeePortal.basicProfile') },
        { id: 'professional-profile', label: t('employeePortal.professionalProfile') },
      ],
    },
    {
      id: 'organizations',
      label: t('employeePortal.organizations'),
      icon: Building2,
      children: [
        { id: 'current-org', label: t('employeePortal.currentOrg') },
        { id: 'previous-org', label: t('employeePortal.previousOrg') },
      ],
    },
    { id: 'achievements', label: t('employeePortal.achievements'), icon: Trophy },
    { id: 'documents', label: 'Documents', icon: FolderOpen },
=======

  const navItems: NavItem[] = [
    { id: 'overview', label: t('employeePortal.overview'), icon: LayoutDashboard },
    { id: 'profile', label: t('employeePortal.myProfile'), icon: User },
    { id: 'organization', label: t('employeePortal.organizations'), icon: Building2 },
    { id: 'searchOrganizations', label: t('employeePortal.searchCompany'), icon: Search},
    { id: 'achievements', label: t('employeePortal.achievements'), icon: Trophy },
>>>>>>> main
    { id: 'feedback', label: t('employeePortal.feedback'), icon: MessageSquare },
  ];

  const handleLogout = () => {
    employeePortalAPI.logout();
    navigate('/employee/login');
  };

<<<<<<< HEAD
  const toggleGroup = (id: string) => {
    setExpandedGroups(prev =>
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };

  const handleNavClick = (section: EmployeeSection) => {
    onSectionChange(section);
    setSidebarOpen(false);
  };

  const isChildActive = (item: NavItem) =>
    item.children?.some(c => c.id === activeSection);
=======
  const getNavLinkClass = (isActive: boolean) =>
    `w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
      isActive ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
    }`;
>>>>>>> main

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <div>
<<<<<<< HEAD
            <p className="text-base font-bold text-gray-900">EmployMe</p>
            <p className="text-xs text-gray-500">Employee Portal</p>
          </div>
        </div>
      </div>

      {/* Employee Info */}
      <div className="px-4 py-4 border-b border-gray-100">
        <div className="flex items-center gap-3 bg-blue-50 rounded-xl p-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">
              {employeeName?.charAt(0)?.toUpperCase() || 'E'}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">{employeeName}</p>
            <p className="text-xs text-blue-600 truncate">{employeeDesignation}</p>
=======
            <p className="text-base font-bold text-gray-900">{employeeName}</p>
            <p className="text-xs text-gray-500">{employeeDesignation}</p>
>>>>>>> main
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;

<<<<<<< HEAD
          if (item.children) {
            const isExpanded = expandedGroups.includes(item.id);
            const hasActiveChild = isChildActive(item);

            return (
              <div key={item.id}>
                <button
                  onClick={() => toggleGroup(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    hasActiveChild
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>

                {isExpanded && (
                  <div className="mt-1 ml-4 pl-4 border-l-2 border-gray-100 space-y-1">
                    {item.children.map((child) => (
                      <button
                        key={child.id}
                        onClick={() => handleNavClick(child.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === child.id
                            ? 'bg-blue-600 text-white font-medium'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id as EmployeeSection)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeSection === item.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span>{item.label}</span>
            </button>
=======
          return (
            <NavLink
              key={item.id}
              to={`/employee/dashboard/${item.id}`}
              className={({ isActive }) => getNavLinkClass(isActive)}
              onClick={() => setSidebarOpen(false)}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span>{item.label}</span>
            </NavLink>
>>>>>>> main
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="px-3 py-4 border-t border-gray-100 space-y-1">
        <LanguageSwitcher variant="sidebar" />
        <button
          onClick={() => navigate('/employee/change-password')}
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
