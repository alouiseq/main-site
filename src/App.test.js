import { render, screen, within } from '@testing-library/react';
import App from './App';
import experiences from './assets/dataFiles/experiences.json';
import projects from './assets/dataFiles/projects.json';

const sections = ['home', 'journey', 'projects', 'contact'];

test('renders a nav link and a matching section for every section', () => {
  const { container } = render(<App />);
  const nav = screen.getByRole('navigation', { name: /main navigation/i });

  sections.forEach((id) => {
    expect(within(nav).getByRole('link', { name: id })).toHaveAttribute('href', `#${id}`);
    expect(container.querySelector(`section#${id}`)).toBeInTheDocument();
  });
});

test('marks home as the active section on load', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: /main navigation/i });

  expect(within(nav).getByRole('link', { name: 'home' })).toHaveAttribute('aria-current', 'page');
});

test('renders every experience from experiences.json', () => {
  render(<App />);

  experiences.forEach((exp) => {
    expect(screen.getByRole('heading', { name: exp.title })).toBeInTheDocument();
  });
});

test('renders every project from projects.json with status-aware links', () => {
  render(<App />);

  projects.forEach((project) => {
    expect(screen.getByRole('heading', { name: project.name })).toBeInTheDocument();

    if (project.status) {
      expect(screen.getByText(project.status)).toBeInTheDocument();
    }

    if (project.liveUrl) {
      expect(screen.getByRole('link', { name: `Visit ${project.name}` })).toHaveAttribute(
        'href',
        project.liveUrl
      );
    } else {
      expect(screen.queryByRole('link', { name: `Visit ${project.name}` })).not.toBeInTheDocument();
    }

    if (project.githubUrl) {
      expect(screen.getByRole('link', { name: `View ${project.name} source code` })).toHaveAttribute(
        'href',
        project.githubUrl
      );
    } else {
      expect(screen.queryByRole('link', { name: `View ${project.name} source code` })).not.toBeInTheDocument();
    }

    (project.links || []).forEach((link) => {
      const matches = screen.getAllByRole('link', { name: link.label });
      expect(matches.length).toBeGreaterThan(0);
      matches.forEach((el) => expect(el).toHaveAttribute('href', link.url));
    });
  });
});
