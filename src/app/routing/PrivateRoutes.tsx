import {Route, Routes} from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import Dashbord from '../modules/app/components/Dashbord'
import BasicTable from '../modules/app/components/reports/BasicTable'
import PaymentTransaction from '../modules/app/components/reports/PaymentTransaction'

const PrivateRoutes = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route path='dashboard' element={<Dashbord />} />
      <Route path='payment-transaction' element={<PaymentTransaction />} />
      <Route path='basic-table' element={<BasicTable />} />
      <Route index element={<Dashbord />} />
    </Route>
  </Routes>
)

export {PrivateRoutes}