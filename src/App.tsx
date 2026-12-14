import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { DashboardPage } from './pages/DashboardPage'
import { HomePage } from './pages/HomePage'
import { InformationPage } from './pages/InformationPage'
import { FoundationPage } from './pages/FoundationPage'
import { ContextMapPage } from './pages/ContextMapPage'
import { CleanArchitecturePage } from './pages/CleanArchitecturePage'
import { EvolutionPage } from './pages/EvolutionPage'
import { ClientsDiscoveryPage } from './pages/ClientsDiscoveryPage'
import { EngineeringCenterPage } from './pages/EngineeringCenterPage'
import { PromptsPage } from './pages/PromptsPage'
import { DiaryPage } from './pages/DiaryPage'
import { ExercisesPage } from './pages/ExercisesPage'
import { MethodologyPage } from './pages/MethodologyPage'
import { AcceptanceCriteriaLessonPage } from './pages/AcceptanceCriteriaLessonPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="fundacao-arquitetura" element={<FoundationPage />} />
          <Route path="context-map" element={<ContextMapPage />} />
          <Route path="clean-architecture" element={<CleanArchitecturePage />} />
          <Route path="evolucao-solution" element={<EvolutionPage />} />
          <Route path="dominio-clientes" element={<ClientsDiscoveryPage />} />
          <Route path="entidades-clientes" element={<ClientsDiscoveryPage />} />
          <Route path="explorador-solution" element={<EngineeringCenterPage />} />
          <Route path="central-engenharia" element={<EngineeringCenterPage />} />
          <Route path="laboratorio-depuracao" element={<EngineeringCenterPage />} />
          <Route path="prompts" element={<PromptsPage />} />
          <Route path="diario-engenharia" element={<DiaryPage />} />
          <Route path="exercicios" element={<ExercisesPage />} />
          <Route path="metodologia" element={<MethodologyPage />} />
          <Route path="aula-32-criterios-de-aceitacao" element={<AcceptanceCriteriaLessonPage />} />
          <Route path="*" element={<InformationPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
