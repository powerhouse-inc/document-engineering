import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { InputDiff } from './input/subcomponent/input-diff.js'
import { TextDiff } from './input/subcomponent/text-diff.js'
import { PasswordStrength } from './password-input/password-strength.js'
import TimeSelector from './time-picker/subcomponents/time-selector.js'

// These sit on backgrounds that turn dark, where the dark grey text of the
// light theme can't be read.
describe('text in dark mode', () => {
  it('is light in compared values', () => {
    render(
      <InputDiff data-testid="field">
        <TextDiff baseValue="same" value="same" viewMode="addition" />
      </InputDiff>
    )
    expect(screen.getByTestId('field')).toHaveClass('text-gray-700', 'dark:text-gray-50')
    expect(screen.getByText('same').closest('.text-gray-700')).toHaveClass('dark:text-gray-50')
  })

  it('is light in the password strength panel', () => {
    render(<PasswordStrength password="" />)
    expect(screen.getByText('Password strength')).toHaveClass('dark:text-gray-50')
  })

  it('is light for the times to choose from, but not on the white selected one', () => {
    render(<TimeSelector options={['01', '02']} selectedValue="01" onSelect={vi.fn()} isCyclic={false} />)
    expect(screen.getByText('02')).toHaveClass('dark:text-gray-50')
    expect(screen.getByText('01')).not.toHaveClass('dark:text-gray-50')
  })
})
