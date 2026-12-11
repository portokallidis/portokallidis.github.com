import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { expect, it } from 'vitest';
import Home from '../src/routes/Home';
import { publishedRoute } from '../src/route-manifest';

it('introduces Nick by name and lets readers stop and restart the rolling text', async () => {
  render(<MemoryRouter><Home /></MemoryRouter>);
  expect(screen.getByRole('heading', { level: 1 })).toHaveAccessibleName(/Nick Portokallidis/i);
  const pause = screen.getByRole('checkbox', { name: /pause rolling text/i });
  const reader = userEvent.setup();
  await reader.click(pause);
  expect(pause).toBeChecked();
  await reader.keyboard(' ');
  expect(pause).not.toBeChecked();
  expect(within(screen.getByRole('region', { name: /Selected work/i })).getAllByRole('link').length).toBeGreaterThan(2);
});

it('retires the conversation as a published route', () => {
  expect(publishedRoute('/lab/ask-about-my-work')).toBeUndefined();
  expect(publishedRoute('/work/thrombus-plus')?.kind).toBe('case');
});

it('uses descriptive experience links and keeps numbers off the cover', () => {
  const view = render(<MemoryRouter><Home /></MemoryRouter>);
  expect(view.container).not.toHaveTextContent(/\d/);
  const experience = screen.getByRole('region', { name: 'Experience in brief' });
  expect(within(experience).getByRole('link', { name: /published AI research/i })).toHaveAttribute('href', '/about#publications');
});

it('introduces Nick without assigning the visitor to an industry', () => {
  render(<MemoryRouter><Home /></MemoryRouter>);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hi, I’m Nick Portokallidis.');
  const intro = screen.getByRole('region', { name: /Hi, I’m Nick Portokallidis/i });
  expect(within(intro).getByRole('paragraph')).toHaveTextContent(/^I write software, build products, and publish research on AI\.$/);
  expect(intro).not.toHaveTextContent(/healthcare|teacher|classroom|ultrasound|medical|education/i);
});
