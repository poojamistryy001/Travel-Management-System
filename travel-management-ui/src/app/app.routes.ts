import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { Landing } from './pages/landing/landing';
import { Login } from './features/auth/login/login';
import { Home } from './features/dashboard/home/home';
import { CreateRequest } from './features/travel-request/create-request/create-request';
import { MyRequests } from './features/travel-request/my-requests/my-requests';
import { PendingApprovals } from './features/approval/pending-approvals/pending-approvals';
import { AddExpense } from './features/expense/add-expense/add-expense';
import { ExpenseList } from './features/expense/expense-list/expense-list';
import { TravelCostReport } from './features/reports/travel-cost-report/travel-cost-report';
import { ExpenseSummary } from './features/reports/expense-summary/expense-summary';
import { EmployeeHistory } from './features/reports/employee-history/employee-history';
import { Finance } from './features/finance/finance';
import { AddItinerary } from './features/itinerary/add-itinerary/add-itinerary';
import { ItineraryList } from './features/itinerary/itinerary-list/itinerary-list';
import { AdminDashboard } from './features/admin/dashboard/dashboard';
import { EditUser } from './features/admin/edit-user/edit-user';
import { AddUser } from './features/admin/add-user/add-user';
import { UsersList } from './features/admin/users-list/users-list';
import { AuditLogs } from './features/admin/audit-logs/audit-logs';
import { PolicyViolations } from './features/admin/policy-violations/policy-violations';
import { EditRequest } from './features/travel-request/edit-request/edit-request';
import { PolicyManagement } from './features/admin/policy-management/policy-management';


export const routes: Routes = [

  {
    path: '',
    component: Landing
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'dashboard',
    component: Home,
    canActivate: [authGuard]
  },

  {
    path: 'requests',
    component: CreateRequest,
    canActivate: [authGuard]
  },

  {
    path: 'my-requests',
    component: MyRequests,
    canActivate: [authGuard]
  },

  {
    path: 'approvals',
    component: PendingApprovals,
    canActivate: [authGuard]
  },

  {
    path: 'add-expense',
    component: AddExpense,
  },

  {
    path: 'expenses',
    component: ExpenseList,
  },

  {
    path: 'travel-cost-report',
    component: TravelCostReport
  },

  {
    path: 'expense-summary',
    component: ExpenseSummary
  },

  {
    path: 'employee-history',
    component: EmployeeHistory
  },

  {
    path: 'finance',
    component: Finance,
    canActivate: [authGuard]
  },

  {
    path: 'add-itinerary',
    component: AddItinerary
  },

  {
    path: 'itinerary-list',
    component: ItineraryList
  },

  {
    path: 'admin-dashboard',
    component: AdminDashboard,
    canActivate: [authGuard]
  },

  {
    path: 'users-list',
    component: UsersList,
    canActivate: [authGuard]
  },

  {
    path: 'add-user',
    component: AddUser,
    canActivate: [authGuard]
  },

  {
    path: 'edit-user/:id',
    component: EditUser,
    canActivate: [authGuard]
  },

  {
    path: 'audit-logs',
    component: AuditLogs
  },

  {
    path: 'policy-violations',
    component: PolicyViolations
  },

  {
    path: 'edit-request/:id',
    component: EditRequest,
    canActivate: [authGuard]
  },
  {
    path: 'policy-management',
    component: PolicyManagement,
    canActivate: [authGuard]
  }

];