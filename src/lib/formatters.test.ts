import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { formatDate, formatDateTime, getDaysRemaining } from './formatters'

// Aaj ke 23 Dec 2026 se offset days ki local date string banata hai
function localDateString(offsetDays: number): string {
  const d = new Date(2026, 11, 23, 12, 0, 0)
  d.setDate(d.getDate() + offsetDays)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return y + '-' + m + '-' + day + 'T12:00:00'
}

describe('formatDate', () => {
  it('valid date ko "May 10, 2026" format mein badalta hai', () => {
    expect(formatDate('2026-05-10T12:00:00')).toBe('May 10, 2026')
  })

  it('null aur undefined par same placeholder return karta hai', () => {
    expect(formatDate(null)).toBe(formatDate(undefined))
    expect(formatDate(null)).not.toBe('')
  })

  it('invalid date string ko waise hi return karta hai', () => {
    expect(formatDate('not-a-date')).toBe('not-a-date')
  })
})

describe('formatDateTime', () => {
  it('date aur time dono include karta hai', () => {
    const result = formatDateTime('2026-05-10T14:30:00')
    expect(result).toContain('May 10, 2026')
    expect(result).toContain('2:30')
  })

  it('invalid date ko waise hi return karta hai', () => {
    expect(formatDateTime('bad')).toBe('bad')
  })
})

describe('getDaysRemaining', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 23, 9, 0, 0))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('null ya invalid date par null return karta hai', () => {
    expect(getDaysRemaining(null)).toBeNull()
    expect(getDaysRemaining('not-a-date')).toBeNull()
  })

  it('aaj ki deadline par "Due today" aur urgent hai', () => {
    expect(getDaysRemaining(localDateString(0))).toMatchObject({
      days: 0,
      text: 'Due today',
      isUrgent: true,
      isOverdue: false,
    })
  })

  it('kal ki deadline par "Due tomorrow" aur urgent hai', () => {
    expect(getDaysRemaining(localDateString(1))).toMatchObject({
      days: 1,
      text: 'Due tomorrow',
      isUrgent: true,
      isOverdue: false,
    })
  })

  it('3 din baad urgent hai', () => {
    expect(getDaysRemaining(localDateString(3))).toMatchObject({
      days: 3,
      text: '3 days left',
      isUrgent: true,
      isOverdue: false,
    })
  })

  it('5 din baad urgent nahi hai', () => {
    expect(getDaysRemaining(localDateString(5))).toMatchObject({
      days: 5,
      text: '5 days left',
      isUrgent: false,
      isOverdue: false,
    })
  })

  it('kal ki deadline overdue hai', () => {
    expect(getDaysRemaining(localDateString(-1))).toMatchObject({
      days: 1,
      text: '1d overdue',
      isUrgent: false,
      isOverdue: true,
    })
  })
})
