import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from '../App';
import { Projects } from '../components/Projects';
import { getProfileInitials, isConfiguredEmail, isConfiguredUrl } from '../utils/helpers';

// Prevent jsdom scrollIntoView errors
Element.prototype.scrollIntoView = vi.fn();

describe('Personal Profile Portfolio', () => {
  it('renders all required sections and verified academic details without invented info', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Perumal');
    expect(screen.getByText('P')).toBeInTheDocument();
    expect(screen.getByText(/Full-Stack Developer/i)).toBeInTheDocument();
    expect(screen.getByText(/B\.E\. Computer Science and Engineering \(Cyber Security\)/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Anna University/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/8\.5/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('perumal192008@gmail.com')).toBeInTheDocument();
    expect(screen.getByText('https://www.linkedin.com/in/perumal2008')).toBeInTheDocument();
    expect(screen.getByText('https://github.com/perumal2008')).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Open LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/perumal2008'
    );
    expect(screen.getByRole('link', { name: 'Open GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/perumal2008'
    );
    expect(screen.getByRole('link', { name: 'Footer Email link' })).toHaveAttribute(
      'href',
      'mailto:perumal192008@gmail.com'
    );

    const nav = screen.getByRole('navigation', { name: 'Primary Navigation' });
    ['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact'].forEach((label) => {
      expect(within(nav).getByRole('link', { name: label })).toBeInTheDocument();
    });

    expect(screen.getByRole('button', { name: /Back to top/i })).toBeInTheDocument();
  });

  it('displays categorized skills and filters categories interactively', async () => {
    const user = userEvent.setup();
    render(<App />);

    const skillsSection = document.getElementById('skills');
    const scoped = within(skillsSection);

    expect(scoped.getByText('React.js')).toBeInTheDocument();
    expect(scoped.getByText('Spring Boot')).toBeInTheDocument();
    expect(scoped.getByText('MongoDB')).toBeInTheDocument();
    expect(scoped.getByText('Docker')).toBeInTheDocument();

    await user.click(scoped.getByRole('button', { name: 'Database' }));

    expect(scoped.getByText('MongoDB')).toBeInTheDocument();
    expect(scoped.getByText('MySQL')).toBeInTheDocument();
    expect(scoped.queryByText('Spring Boot')).not.toBeInTheDocument();

    await user.click(scoped.getByRole('button', { name: 'All Categories' }));
    expect(scoped.getByText('Spring Boot')).toBeInTheDocument();
  });

  it('renders BreakLingual and Export Buyer Dashboard projects with live GitHub repository links', () => {
    render(<App />);

    const projectsSection = document.getElementById('projects');
    const scoped = within(projectsSection);

    expect(scoped.getByRole('heading', { name: 'BreakLingual' })).toBeInTheDocument();
    expect(scoped.getByRole('heading', { name: 'Export Buyer Dashboard' })).toBeInTheDocument();
    expect(
      scoped.getByText(/An AI-powered inclusive education platform designed to support regional language learning and accessibility\./i)
    ).toBeInTheDocument();

    expect(
      scoped.getByRole('link', { name: 'View BreakLingual source code on GitHub' })
    ).toHaveAttribute('href', 'https://github.com/perumal2008/break-lingual');

    expect(
      scoped.getByRole('link', { name: 'View Export Buyer Dashboard source code on GitHub' })
    ).toHaveAttribute('href', 'https://github.com/perumal2008/export-buyer-dashboard');
  });

  it('notifies safely when a project GitHub repository URL is still a placeholder', async () => {
    const user = userEvent.setup();
    const onNotify = vi.fn();
    render(
      <Projects
        projects={[
          {
            id: 'demo',
            title: 'Demo App',
            category: 'Demo',
            visualType: 'ai-edu',
            description: 'Demo project.',
            technologies: ['React.js'],
            highlights: ['Demo highlight'],
            githubUrl: '[YOUR DEMO GITHUB URL]',
          },
        ]}
        onNotify={onNotify}
      />
    );

    await user.click(screen.getByRole('link', { name: /Demo App GitHub repository placeholder/i }));
    expect(onNotify).toHaveBeenCalledWith(
      expect.stringContaining('Placeholder URL active for Demo App')
    );
  });

  it('switches interactive Hero console tabs cleanly', async () => {
    const user = userEvent.setup();
    render(<App />);

    const tablist = screen.getByRole('tablist', { name: 'Developer console views' });
    await user.click(within(tablist).getByRole('tab', { name: 'stack.json' }));
    expect(screen.getByLabelText('Core technology stack summary')).toBeInTheDocument();

    await user.click(within(tablist).getByRole('tab', { name: 'ask-ai' }));
    expect(screen.getByLabelText('Quick Portfolio AI Q&A')).toBeInTheDocument();
  });

  it('validates the contact form and shows confirmation after valid input', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Send Message/i }));
    const alerts = screen.getAllByRole('alert');
    expect(alerts.length).toBeGreaterThanOrEqual(4);

    await user.type(screen.getByLabelText('Your Name'), 'Priya Nair');
    await user.type(screen.getByLabelText('Your Email'), 'priya@example.org');
    await user.type(screen.getByLabelText('Subject'), 'Summer Internship Opportunity');
    await user.type(
      screen.getByLabelText('Message'),
      'Hello, we would like to discuss a software engineering internship.'
    );

    await user.click(screen.getByRole('button', { name: /Send Message/i }));
    expect(screen.getByText(/Message Ready/i)).toBeInTheDocument();
    expect(screen.getByText(/Priya Nair/)).toBeInTheDocument();
    const mailtoBtn = screen.getByRole('link', { name: /Open in Email Client/i });
    expect(mailtoBtn).toHaveAttribute('href', expect.stringContaining('mailto:perumal192008@gmail.com'));
  });

  it('opens Portfolio AI Assistant, answers grounded queries, and closes on Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Open Portfolio AI Assistant/i }));
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();

    const input = within(dialog).getByLabelText(/Ask a question about this portfolio/i);
    await user.type(input, 'What is your CGPA at Anna University?{enter}');

    expect(
      within(dialog).getByText(/pursuing B\.E\. Computer Science and Engineering \(Cyber Security\) at Anna University, with a CGPA of 8\.5/i)
    ).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('toggles mobile navigation drawer properly', async () => {
    const user = userEvent.setup();
    render(<App />);

    const menuButton = screen.getByRole('button', { name: /Open navigation menu/i });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  });

  it('validates placeholder and initials helper utilities', () => {
    expect(getProfileInitials({ name: 'Perumal', initials: 'P' })).toBe('P');
    expect(getProfileInitials({ name: 'Perumal', initials: '' })).toBe('P');
    expect(getProfileInitials({ name: 'Arjun Kumar', initials: 'YN' })).toBe('AK');
    expect(isConfiguredUrl('[YOUR GITHUB URL]')).toBe(false);
    expect(isConfiguredUrl('https://github.com/octocat')).toBe(true);
    expect(isConfiguredEmail('[YOUR EMAIL]')).toBe(false);
    expect(isConfiguredEmail('student@annauniv.edu')).toBe(true);
  });
});
