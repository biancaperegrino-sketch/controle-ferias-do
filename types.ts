
export interface Employee {
  id: string;
  name: string;
  role: string;
  unit: string;
  email: string;
  status: 'Ativo' | 'Em Licença' | 'Desligado';
  avatar: string;
}

export interface VacationRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  role: string;
  unit: string;
  dates: string;
  balance: string;
  color: string;
  avatar: string;
}

export interface Holiday {
  id: string;
  name: string;
  date: string;
  type: 'Nacional' | 'Estadual' | 'Corporativo';
  region?: string;
  color: string;
}

export interface Stat {
  label: string;
  value: string | number;
  subtext: string;
  trend?: string;
  icon: string;
  iconBg: string;
  iconColor: string;
}
