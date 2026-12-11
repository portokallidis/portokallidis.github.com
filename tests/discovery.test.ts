import { expect, it, vi } from 'vitest';
import { portfolioGuide } from '../src/discovery';
import { registerPortfolioTool } from '../src/webmcp';

it('serves the same public guide through a read-only tool and releases it on disposal', async () => {
  const target = document.implementation.createHTMLDocument();
  const registerTool = vi.fn<(tool: {
    name: string;
    annotations: { readOnlyHint: boolean };
    execute(input: { section: string }): Promise<string>;
  }, options: { signal: AbortSignal }) => void>();
  Object.defineProperty(target, 'modelContext', { value: { registerTool } });
  const dispose = registerPortfolioTool(target);
  const [[tool, options]] = registerTool.mock.calls;
  expect(tool.name).toBe('read_portfolio');
  expect(tool.annotations.readOnlyHint).toBe(true);
  const sections = await Promise.all(['profile', 'projects', 'publications'].map(section => tool.execute({ section })));
  expect(sections.join('\n\n') + '\n').toBe(portfolioGuide());
  await expect(tool.execute({ section: 'unknown' })).rejects.toThrow(TypeError);
  dispose?.();
  expect(options.signal.aborted).toBe(true);
});
