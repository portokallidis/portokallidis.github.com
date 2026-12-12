import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { expect, it } from 'vitest';
import Home from '../src/routes/Home';
import { publishedRoute } from '../src/route-manifest';

it('identifies Nick in the portrait and exposes the areas of practice as a focusable list', () => {
  render(<MemoryRouter><Home /></MemoryRouter>);
  expect(screen.getByRole('img', { name: 'Ink portrait of Nick Portokallidis' })).toBeInTheDocument();
  const areas = screen.getByRole('region', { name: 'Areas of practice' });
  expect(areas).toHaveAttribute('tabindex', '0');
  const list = within(areas).getByRole('list');
  for (const label of ['Distributed Systems', 'Cloud Engineering', 'IoT', 'EdTech', 'AI pipelines']) {
    expect(within(list).getByText(label)).toBeInTheDocument();
  }
  expect(screen.queryByRole('checkbox', { name: /pause/i })).toBeNull();
  expect(within(screen.getByRole('region', { name: /Selected work/i })).getAllByRole('link').length).toBeGreaterThan(2);
});

it('retires the conversation as a published route', () => {
  expect(publishedRoute('/lab/ask-about-my-work')).toBeUndefined();
  expect(publishedRoute('/work/thrombus-plus')?.kind).toBe('case');
});

it('uses unnumbered descriptive experience links', () => {
  render(<MemoryRouter><Home /></MemoryRouter>);
  const experience = screen.getByRole('region', { name: 'Experience in brief' });
  for (const link of within(experience).getAllByRole('link')) expect(link).not.toHaveTextContent(/\d/);
  expect(within(experience).getByRole('link', { name: /published AI research/i })).toHaveAttribute('href', '/about/#publications');
});

it('introduces Nick without assigning the visitor to an industry', () => {
  render(<MemoryRouter><Home /></MemoryRouter>);
  const intro = screen.getByRole('region', { name: /Hi, I’m Nick Portokallidis/i });
  expect(within(intro).getByRole('heading', { level: 1 })).toHaveTextContent('Hi, I’m Nick Portokallidis.');
  const [lead, details] = within(intro).getAllByRole('paragraph');
  expect(lead.textContent).toBe('I write software and research papers.');
  const description = details.textContent;
  expect(description).toBe('I’ve been building products since 2009. My research focuses on AI.');
  expect(publishedRoute('/')?.description).toBe(description);
  expect(intro).not.toHaveTextContent(/healthcare|teacher|classroom|ultrasound|medical|education/i);
});
