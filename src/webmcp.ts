import { siteOrigin } from './route-manifest';

type ToolContext = {
  registerTool(tool: {
    name: string;
    description: string;
    inputSchema: object;
    annotations: { readOnlyHint: boolean };
    execute(input: { section?: unknown }, options?: { signal?: AbortSignal }): Promise<string>;
  }, options: { signal: AbortSignal }): void | Promise<void>;
};

export function registerPortfolioTool(target: Document) {
  const registration = new AbortController();
  try {
    const context = (target as Document & { modelContext?: ToolContext }).modelContext;
    if (!context?.registerTool) return;
    const pending = context.registerTool({
      name: 'read_portfolio',
      description: 'Read Nick Portokallidis’s public profile, project roles and contributions, or research publications with links to the sources.',
      inputSchema: {
        type: 'object', additionalProperties: false, required: ['section'],
        properties: { section: { type: 'string', enum: ['profile', 'projects', 'publications'] } },
      },
      annotations: { readOnlyHint: true },
      async execute({ section }, { signal } = {}) {
        if (section !== 'profile' && section !== 'projects' && section !== 'publications') {
          throw new TypeError('Choose profile, projects, or publications.');
        }
        const { portfolioSections } = await import('./discovery');
        registration.signal.throwIfAborted();
        signal?.throwIfAborted();
        return portfolioSections(siteOrigin)[section];
      },
    }, { signal: registration.signal });
    void Promise.resolve(pending).catch(() => registration.abort());
  } catch {
    // The browser may disable tool registration for this document.
    registration.abort();
  }
  return () => registration.abort();
}
