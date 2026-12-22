import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Dropdown, DropdownContent, DropdownItem, DropdownLabel, DropdownTrigger } from './index.js'

const textColors = (element: Element) =>
  [...element.classList].filter((name) => /^(dark:)?text-(gray|slate|charcoal)-\d+$/.test(name))

describe('Dropdown in dark mode', () => {
  // The backgrounds turn dark, so every part needs a light text to go with it.
  it('gives the button, label and entries a light text of their own', () => {
    render(
      <Dropdown open>
        <DropdownTrigger data-testid="trigger">Actions</DropdownTrigger>
        <DropdownContent>
          <DropdownLabel>More</DropdownLabel>
          <DropdownItem>Edit</DropdownItem>
        </DropdownContent>
      </Dropdown>
    )
    expect(textColors(screen.getByTestId('trigger'))).toEqual(['text-gray-900', 'dark:text-gray-50'])
    expect(textColors(screen.getByText('More'))).toEqual(['text-gray-700', 'dark:text-gray-50'])
    expect(textColors(screen.getByText('Edit'))).toEqual(['text-gray-700', 'dark:text-gray-50'])
    expect([...screen.getByText('Edit').classList]).toContain('dark:hover:bg-slate-500')
  })
})
