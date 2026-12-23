import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { StatusBadge } from './StatusBadge'
import { STATUS_CONFIG } from '@/lib/constants'
import type { ApplicationStatus } from '@/types/application'

const statuses = Object.keys(STATUS_CONFIG) as ApplicationStatus[]

describe('StatusBadge', () => {
  it.each(statuses)('%s status ka label dikhata hai', (status) => {
    render(<StatusBadge status={status} />)
    expect(screen.getByText(STATUS_CONFIG[status].label)).toBeInTheDocument()
  })

  it('showIcon true par icon dikhata hai', () => {
    const { container } = render(<StatusBadge status="Applied" />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('showIcon false par icon nahi dikhata', () => {
    const { container } = render(<StatusBadge status="Applied" showIcon={false} />)
    expect(container.querySelector('svg')).not.toBeInTheDocument()
  })

  it('custom className apply karta hai', () => {
    const { container } = render(<StatusBadge status="Offer" className="my-test-class" />)
    expect(container.firstChild).toHaveClass('my-test-class')
  })
})
