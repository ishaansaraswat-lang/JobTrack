import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { EmptyState } from './EmptyState'

describe('EmptyState', () => {
  it('title aur description dikhata hai', () => {
    render(<EmptyState title="Koi application nahi" description="Pehli application add karein" />)
    expect(screen.getByText('Koi application nahi')).toBeInTheDocument()
    expect(screen.getByText('Pehli application add karein')).toBeInTheDocument()
  })

  it('default icon render karta hai', () => {
    const { container } = render(<EmptyState title="T" description="D" />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('actionLabel aur onAction dono hone par button dikhata hai', () => {
    render(<EmptyState title="T" description="D" actionLabel="Add karein" onAction={() => {}} />)
    expect(screen.getByRole('button', { name: 'Add karein' })).toBeInTheDocument()
  })

  it('button click par onAction call hota hai', () => {
    const onAction = vi.fn()
    render(<EmptyState title="T" description="D" actionLabel="Add karein" onAction={onAction} />)
    fireEvent.click(screen.getByRole('button', { name: 'Add karein' }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it('sirf actionLabel ho to button nahi dikhata', () => {
    render(<EmptyState title="T" description="D" actionLabel="Add karein" />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('sirf onAction ho to button nahi dikhata', () => {
    render(<EmptyState title="T" description="D" onAction={() => {}} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
