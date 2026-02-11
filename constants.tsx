
import { Employee, VacationRequest, Holiday } from './types';

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'EMP-1',
    name: 'Sarah Connor',
    role: 'Gerente Sênior',
    unit: 'Engenharia',
    email: 'sarah.connor@empresa.com',
    status: 'Ativo',
    avatar: 'https://picsum.photos/seed/sarah/100/100'
  },
  {
    id: 'EMP-2',
    name: 'Michael Foster',
    role: 'Desenvolvedor Frontend',
    unit: 'Produto',
    email: 'michael.foster@empresa.com',
    status: 'Em Licença',
    avatar: 'https://picsum.photos/seed/michael/100/100'
  },
  {
    id: 'EMP-3',
    name: 'James Richardson',
    role: 'Arquiteto de Software',
    unit: 'Engenharia',
    email: 'james.richardson@empresa.com',
    status: 'Ativo',
    avatar: 'https://picsum.photos/seed/james/100/100'
  }
];

export const INITIAL_VACATION_REQUESTS: VacationRequest[] = [
  {
    id: 'VAC-1',
    employeeId: 'EMP-4',
    employeeName: 'Jane Cooper',
    role: 'Engenheira de Software',
    unit: 'Engenharia',
    dates: '12 Out - 20 Out',
    balance: '12 Dias',
    color: 'text-emerald-400',
    avatar: 'https://picsum.photos/seed/jane/100/100'
  },
  {
    id: 'VAC-2',
    employeeId: 'EMP-5',
    employeeName: 'Cody Fisher',
    role: 'Gerente de Produto',
    unit: 'Produto',
    dates: '15 Out - 16 Out',
    balance: '18 Dias',
    color: 'text-emerald-400',
    avatar: 'https://picsum.photos/seed/cody/100/100'
  },
  {
    id: 'VAC-3',
    employeeId: 'EMP-6',
    employeeName: 'Esther Howard',
    role: 'Líder de Marketing',
    unit: 'Marketing',
    dates: '01 Nov - 01 Fev',
    balance: '5 Dias',
    color: 'text-yellow-500',
    avatar: 'https://picsum.photos/seed/esther/100/100'
  }
];

export const INITIAL_HOLIDAYS: Holiday[] = [
  { id: 'H-1', name: "Confraternização Universal", date: '1 Jan, 2024', type: 'Nacional', region: 'Brasil', color: 'bg-indigo-900/40 text-indigo-300' },
  { id: 'H-2', name: "Tiradentes", date: '21 Abr, 2024', type: 'Nacional', region: 'Brasil', color: 'bg-indigo-900/40 text-indigo-300' },
  { id: 'H-3', name: "Revolução Constitucionalista", date: '9 Jul, 2024', type: 'Estadual', region: 'São Paulo', color: 'bg-amber-900/40 text-amber-300' },
  { id: 'H-4', name: "Dia de São Jorge", date: '23 Abr, 2024', type: 'Estadual', region: 'Rio de Janeiro', color: 'bg-amber-900/40 text-amber-300' },
  { id: 'H-5', name: "Aniversário da Empresa", date: '15 Mar, 2024', type: 'Corporativo', region: 'Global', color: 'bg-emerald-900/40 text-emerald-300' }
];
