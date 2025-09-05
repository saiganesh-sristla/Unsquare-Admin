export interface Lead {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  projectType: string;
  message?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthContextType {
  isAuthenticated: boolean;
  admin: any | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface LeadsStats {
  totalLeads: number;
  todayLeads: number;
  thisWeekLeads: number;
  thisMonthLeads: number;
}
