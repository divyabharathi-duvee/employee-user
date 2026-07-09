import { storage } from './storage';
import { DEMO_COMPANIES, DEMO_EMPLOYEES } from '../constants/demoData';

export const initializeDemoData = () => {
  const companies = storage.getCompanies();
  const employees = storage.getEmployees();
  
  // Only initialize if no companies exist
  if (companies.length === 0) {
    DEMO_COMPANIES.forEach(company => {
      storage.saveCompany(company);
    });
    console.log('Demo companies initialized');
  }
  
  // Only initialize if no employees exist
  if (employees.length === 0) {
    DEMO_EMPLOYEES.forEach(employee => {
      storage.saveEmployee(employee);
    });
    console.log('Demo employees initialized');
  }
};
