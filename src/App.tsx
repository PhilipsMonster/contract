import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import Overview from './pages/Overview'
import Templates from './pages/Templates'
import Generate from './pages/Generate'
import GeneratedContracts from './pages/GeneratedContracts'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<Overview />} />
          <Route path="templates" element={<Templates />} />
          <Route path="generate" element={<Generate />} />
          <Route path="contracts" element={<GeneratedContracts />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
