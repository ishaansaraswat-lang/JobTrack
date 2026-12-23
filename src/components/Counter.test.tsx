import { test, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Counter from './Counter'

test('count 0 se shuru hota hai', () => {
  render(<Counter />)
  expect(screen.getByText('Count: 0')).toBeInTheDocument()
})

test('button click par count badhta hai', () => {
  render(<Counter />)
  fireEvent.click(screen.getByRole('button', { name: 'Increase' }))
  expect(screen.getByText('Count: 1')).toBeInTheDocument()
})
