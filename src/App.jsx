import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';

import ReportsBalance from './reports/ReportsBalance';
import ReportsBalanceByDate from './reports/ReportsBalanceByDate';
import AverageByMonth from './reports/AverageByMonth';
import CategoryOverview from './reports/CategoryOverview';
import TransactionsByCategoryDate from './reports/TransactionsByCategoryDate';
import MonthlyExpensesChart from './reports/MonthlyExpensesChart';
import AddTransaction from './pages/AddTransaction';
import ProtectedRoute from './ProtectedRoute';
import TransactionPage from './pages/TransactionPage';
import RolesPage from './pages/RolesPage';
import CategoryPage from './pages/CategoryPage';
import SessionExpired from './pages/SessionExpired';
import HomePage from './pages/HomePage';
import AccountPage from './pages/AccountPage'

function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<ProtectedRoute allowedRoles={["ADMIN","USER"]}><HomePage/></ProtectedRoute>}/>
        <Route path="/accounts" element={<ProtectedRoute allowedRoles={["ADMIN"]}><AccountPage/></ProtectedRoute>}/>
        <Route path="/balance" element={<ProtectedRoute allowedRoles={["USER","ADMIN"]}><ReportsBalance/></ProtectedRoute>} />
        <Route path='/balance-by-date' element={<ProtectedRoute allowedRoles={["USER","ADMIN"]}><ReportsBalanceByDate/></ProtectedRoute>}/>
        <Route path='/average-by-month' element={<ProtectedRoute allowedRoles={["USER","ADMIN"]}><AverageByMonth/></ProtectedRoute>} />
        <Route path='/category-overview' element={<ProtectedRoute allowedRoles={["USER","ADMIN"]}><CategoryOverview/></ProtectedRoute>} />
        <Route path='/transactions-by-category-date' element={<ProtectedRoute allowedRoles={["USER","ADMIN"]}><TransactionsByCategoryDate/></ProtectedRoute>} />
        <Route path='/monthly-chart' element={<ProtectedRoute allowedRoles={["USER","ADMIN"]}><MonthlyExpensesChart/></ProtectedRoute>} />
        <Route path='/add-transaction' element={<ProtectedRoute allowedRoles={["USER","ADMIN"]}><AddTransaction/></ProtectedRoute>} />
        <Route path='/transaction' element={<ProtectedRoute allowedRoles={["USER","ADMIN"]}><TransactionPage/></ProtectedRoute>} />
        <Route path='/roles' element={<ProtectedRoute allowedRoles={["ADMIN"]}><RolesPage/></ProtectedRoute>} />
        <Route path='/category' element={<ProtectedRoute allowedRoles={["ADMIN"]}><CategoryPage/></ProtectedRoute>} />
        <Route path='/session-expired' element={<SessionExpired/>}/>

      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
