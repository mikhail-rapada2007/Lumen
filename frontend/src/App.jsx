import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './screens/Dashboard'
import TaskDetail from './screens/TaskDetail'
import Scan from './screens/Scan'
import Assistant from './screens/Assistant'
import Game from './screens/Game'
import Premium from './screens/Premium'
import Connect from './screens/Connect'
import ComingSoon from './screens/ComingSoon'
import NotFound from './screens/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="calendar" element={<ComingSoon title="Calendar" />} />
        <Route path="tasks" element={<ComingSoon title="Tasks" />} />
        <Route path="tasks/:taskId" element={<TaskDetail />} />
        <Route path="grades" element={<ComingSoon title="Grades" />} />
        <Route path="inbox" element={<ComingSoon title="Inbox" />} />
        <Route path="cards" element={<Game />} />
        <Route path="store" element={<Premium />} />
        <Route path="assistant" element={<Assistant />} />
        <Route path="ocr" element={<Scan />} />
        <Route path="settings" element={<Connect />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
