import React, { createContext, useContext, useState, ReactNode } from 'react';

type Role = 'admin' | 'viewer';

interface RoleContextType {
  role: Role;
  toggleRole: () => void;
  isAdmin: boolean;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<Role>('admin');

  const toggleRole = () => setRole(prev => prev === 'admin' ? 'viewer' : 'admin');

  return (
    <RoleContext.Provider value={{ role, toggleRole, isAdmin: role === 'admin' }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error('useRole must be used within RoleProvider');
  return ctx;
};
