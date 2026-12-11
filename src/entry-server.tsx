import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App from './App';
import { projects } from './content';
import { validateProjects } from './validation';
export { portfolioGuide } from './discovery';

validateProjects(projects);

export async function render(path: string) {
  // Static pages must include completed boundaries inline, even when a page grows.
  const { prelude } = await prerenderToNodeStream(<StaticRouter location={path}><App /></StaticRouter>, {
    progressiveChunkSize: Number.POSITIVE_INFINITY,
  });
  let html = '';
  for await (const chunk of prelude) html += chunk.toString();
  return html;
}
