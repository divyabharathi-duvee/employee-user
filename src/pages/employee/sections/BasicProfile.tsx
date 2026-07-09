import type { Employee } from '../../../types';
import ProfilePage from "../sections/ProfilePage";

interface Props { 
  employee: Employee; 
  onUpdateEmployee?: (fields: Partial<Employee>) => void; 
}

export const BasicProfile = (_props: Props) => {
  return (
    <ProfilePage />
  );
};
