
import { User, UserRole } from '../types';

let MOCK_USERS: User[] = [
  { id: '1', name: 'Sarah Admin', email: 'admin@ofi.com', role: 'ADMIN', avatar: 'SA' },
  { id: '2', name: 'Mike Manager', email: 'manager@ofi.com', role: 'MANAGER', avatar: 'MM' },
  { id: '3', name: 'Quinn Quality', email: 'quality@ofi.com', role: 'QUALITY_OFFICER', avatar: 'QQ' },
];

export const authService = {
  login: async (email: string): Promise<User | null> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = MOCK_USERS.find(u => u.email === email);
        resolve(user || null);
      }, 500);
    });
  },

  getAllUsers: (): User[] => {
    return [...MOCK_USERS];
  },

  addUser: (name: string, email: string, role: UserRole): User => {
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      role,
      avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
    };
    MOCK_USERS = [...MOCK_USERS, newUser];
    return newUser;
  },

  removeUser: (id: string): void => {
    MOCK_USERS = MOCK_USERS.filter(u => u.id !== id);
  }
};
