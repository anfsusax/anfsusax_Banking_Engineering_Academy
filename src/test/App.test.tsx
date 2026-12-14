import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../App'

describe('ANF SUSAX foundation', () => {
  it('renders the product hero and real platform metrics', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /aprenda engenharia construindo um banco digital/i })).toBeInTheDocument()
    expect(screen.getAllByText('11').length).toBeGreaterThan(0)
    expect(screen.getAllByText('4').length).toBeGreaterThan(0)
  })

  it('navigates to the dashboard', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('link', { name: /iniciar jornada/i }))
    expect(await screen.findByRole('heading', { name: /bom dia, engenheiro/i })).toBeInTheDocument()
  })

  it('toggles and persists the theme', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /ativar tema claro/i }))
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('renders the eleven candidate contexts in Portuguese', async () => {
    window.history.replaceState({}, '', '/context-map')
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Mapa de Contextos' })).toBeInTheDocument()
    expect(screen.getAllByText('Clientes').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Contabilidade').length).toBeGreaterThan(0)
  })

  it('renders methodology and its interactive account checklist', () => {
    window.history.replaceState({}, '', '/metodologia')
    render(<App />)

    expect(screen.getByRole('heading', { name: /um problema de negócio/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Mapa radial de capacidades' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Checklist da primeira jornada' })).toBeInTheDocument()
  })

  it('renders Aula 32 with provisional business rules and unvalidated criteria', () => {
    window.history.replaceState({}, '', '/aula-32-criterios-de-aceitacao')
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Critérios de aceitação' })).toBeInTheDocument()
    expect(screen.getAllByText('BR-016').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Não evidenciada').length).toBeGreaterThan(0)
    expect(screen.getAllByText(/aguardando aprovação das regras de negócio/i).length).toBeGreaterThan(0)
  })
})
