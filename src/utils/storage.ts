import type { Company, Employee, User } from '../types';

const COMPANIES_KEY = 'hr_companies';
const EMPLOYEES_KEY = 'hr_employees';
const CURRENT_USER_KEY = 'hr_current_user';

export const storage = {
  // Company operations
  getCompanies(): Company[] {
    const data = localStorage.getItem(COMPANIES_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveCompany(company: Company): void {
    const companies = this.getCompanies();
    companies.push(company);
    localStorage.setItem(COMPANIES_KEY, JSON.stringify(companies));
  },

  getCompanyByUsername(username: string): Company | undefined {
    const companies = this.getCompanies();
    return companies.find(c => c.username === username);
  },

  // Employee operations
  getEmployees(): Employee[] {
    const data = localStorage.getItem(EMPLOYEES_KEY);
    return data ? JSON.parse(data) : [];
  },

  getEmployeesByCompany(companyId: string): Employee[] {
    const employees = this.getEmployees();
    return employees.filter(e => e.companyId === companyId);
  },

  saveEmployee(employee: Employee): void {
    const employees = this.getEmployees();
    employees.push(employee);
    localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees));
  },

  updateEmployee(employeeId: string, updates: Partial<Employee>): void {
    const employees = this.getEmployees();
    const index = employees.findIndex(e => e.id === employeeId);
    if (index !== -1) {
      employees[index] = { ...employees[index], ...updates, updatedAt: new Date().toISOString() };
      localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees));
    }
  },

  deleteEmployee(employeeId: string): void {
    const employees = this.getEmployees();
    const filtered = employees.filter(e => e.id !== employeeId);
    localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(filtered));
  },

  // User session operations
  getCurrentUser(): User | null {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    return data ? JSON.parse(data) : null;
  },

  setCurrentUser(user: User): void {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  },

  clearCurrentUser(): void {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  // Cross-company employee search
  searchEmployeeAcrossCompanies(searchTerm: string): Array<Employee & { companyName: string; companyId: string }> {
    const allEmployees = this.getEmployees();
    const companies = this.getCompanies();
    
    const results: Array<Employee & { companyName: string; companyId: string }> = [];
    
    allEmployees.forEach(employee => {
      const matches = 
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.phoneNumber.includes(searchTerm) ||
        employee.aadharNumber.includes(searchTerm) ||
        employee.panNumber.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (matches) {
        const company = companies.find(c => c.id === employee.companyId);
        results.push({
          ...employee,
          companyName: company?.companyName || 'Unknown Company',
          companyId: employee.companyId,
        });
      }
    });
    
    return results;
  },
};
