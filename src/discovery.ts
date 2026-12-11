import { contact, practiceAreas, projects, publications } from './content';
import { portfolioTagline, siteOrigin } from './route-manifest';

export function portfolioSections(origin: string) {
  const projectLinks = projects.map(project => {
    const path = project.featured ? `/work/${project.slug}/` : '/work/#' + project.slug;
    return `- [${project.name}](${origin}${path}): ${project.role}, ${project.dateLabel}. ${project.contribution}`;
  });
  const paperLinks = publications.map(paper =>
    `- [${paper.title}](${paper.url ?? origin + '/about/#publications'}): ${paper.venue}, ${paper.year}.`
  );
  return {
    profile: [
      '# Nick Portokallidis', '> ' + portfolioTagline, practiceAreas.join(' · '), '## Portfolio',
      [
        `- [Project index](${origin}/work/)`, `- [Biography and education](${origin}/about/)`,
        `- [Publications](${origin}/about/#publications)`, `- [Contact](${origin}/#contact)`,
        `- [GitHub](${contact.github})`,
      ].join('\n'),
    ].join('\n\n'),
    projects: '## Projects\n\n' + projectLinks.join('\n'),
    publications: '## Publications\n\n' + paperLinks.join('\n'),
  };
}

export function portfolioGuide(origin = siteOrigin) {
  return Object.values(portfolioSections(origin)).join('\n\n') + '\n';
}
