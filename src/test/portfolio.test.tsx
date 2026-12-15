import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { Contact } from '../components/Contact';
import { Projects } from '../components/Projects';
import { ProjectModal } from '../components/ProjectModal';
import { ProfileModule } from '../components/ProfileModule';
import { PROJECTS } from '../data/projects';

describe('Projects Section & Collaborator LinkedIn Links', () => {
  afterEach(() => {
    cleanup();
  });

  it('orders all projects accurately and completely removes Heart Attack Predictor', () => {
    expect(PROJECTS.map((p) => p.title)).toEqual([
      'Hriday Vayu – Asthma Risk Prediction',
      'Medical Insurance Premium Predictor',
      'Multi-Platform Movie Recommendation System',
      'AI-Based Automated RQD Calculation',
    ]);

    const serialized = JSON.stringify(PROJECTS).toLowerCase();
    expect(serialized).not.toContain('heart disease');
    expect(serialized).not.toContain('heart attack');
  });

  it('renders Live Demo links for deployed projects and View Project button for non-deployed project', () => {
    render(<Projects />);

    const demoLinks = screen.getAllByRole('link', { name: /Live Demo/i });
    expect(demoLinks).toHaveLength(3);
    expect(demoLinks[0]).toHaveAttribute(
      'href',
      'https://kabirroy12345.github.io/HridyaVayu/',
    );
    expect(demoLinks[1]).toHaveAttribute(
      'href',
      'https://medical-insurance-prediction-55f2.onrender.com/',
    );
    expect(demoLinks[2]).toHaveAttribute(
      'href',
      'https://movie-recommendation-system-main.onrender.com',
    );
    demoLinks.forEach((link) => {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    const viewProjectBtn = screen.getByRole('button', { name: /View Project/i });
    fireEvent.click(viewProjectBtn);
    expect(
      screen.getByText(/Deployment URL pending configuration in projects\.ts/i),
    ).toBeInTheDocument();
  });

  it('opens Hriday Vayu Use Case modal with clickable LinkedIn links for every collaborator', () => {
    render(<Projects />);

    const useCaseButtons = screen.getAllByRole('button', { name: /Use Case/i });
    fireEvent.click(useCaseButtons[0]);

    expect(
      screen.getByRole('link', { name: /Snehil Priyam on LinkedIn/i }),
    ).toHaveAttribute('href', 'https://linkedin.com/in/snehil-priyam-42165126a');
    expect(
      screen.getByRole('link', { name: /Kabir Roy on LinkedIn/i }),
    ).toHaveAttribute('href', 'https://www.linkedin.com/in/kabir-roy-01474527a');
    expect(
      screen.getByRole('link', { name: /Pulkit Agarwal on LinkedIn/i }),
    ).toHaveAttribute('href', 'https://www.linkedin.com/in/pulkitag13/');
  });

  it('redirects each collaborator independently to their own LinkedIn URL without fallback inheritance', () => {
    const baseProject = PROJECTS[0];
    render(
      <ProjectModal
        project={{
          ...baseProject,
          collaborators: [
            { name: 'Snehil Priyam', linkedin: 'https://linkedin.com/in/snehil-priyam-42165126a' },
            { name: 'Team Member 2', linkedin: 'https://www.linkedin.com/in/team-member-2/' },
            { name: 'Team Member 3', linkedin: 'NOT_A_VALID_URL' },
          ],
        }}
        onClose={() => {}}
      />,
    );

    const snehil = screen.getByRole('link', { name: /Snehil Priyam on LinkedIn/i });
    const member2 = screen.getByRole('link', { name: /Team Member 2 on LinkedIn/i });

    expect(snehil).toHaveAttribute('href', 'https://linkedin.com/in/snehil-priyam-42165126a');
    expect(member2).toHaveAttribute('href', 'https://www.linkedin.com/in/team-member-2/');
    expect(snehil).toHaveAttribute('target', '_blank');
    expect(member2).toHaveAttribute('target', '_blank');
    expect(screen.getByText('Team Member 3').closest('a')).toBeNull();
  });

  it('opens Medical Insurance Premium Predictor Use Case modal with all required sections', () => {
    render(<Projects />);

    const useCaseButtons = screen.getAllByRole('button', { name: /Use Case/i });
    fireEvent.click(useCaseButtons[1]);

    expect(screen.getByText('Project Overview')).toBeInTheDocument();
    expect(screen.getByText('Problem Statement')).toBeInTheDocument();
    expect(screen.getByText('Objective')).toBeInTheDocument();
    expect(screen.getByText('Input Features')).toBeInTheDocument();
    expect(screen.getByText('Machine Learning Approach')).toBeInTheDocument();
    expect(screen.getByText('How It Works')).toBeInTheDocument();
    expect(screen.getByText('Technologies Used')).toBeInTheDocument();
    expect(screen.getByText('Real-World Use Case')).toBeInTheDocument();
    expect(screen.getByText('Key Features')).toBeInTheDocument();
    expect(screen.getByText('My Contribution')).toBeInTheDocument();
    expect(screen.getByText('Collaborators / Team Members')).toBeInTheDocument();
    expect(screen.getByText('Individual Project')).toBeInTheDocument();
  });
});

describe('Contact Form Validation, Loading, Success & Error States', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it('validates empty name, invalid email, empty subject, and empty message', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    render(<Contact />);

    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    expect(screen.getByText('Please enter your full name.')).toBeInTheDocument();
    expect(screen.getByText('Please enter your email address.')).toBeInTheDocument();
    expect(screen.getByText('Please provide a subject.')).toBeInTheDocument();
    expect(
      screen.getByText('Please enter a message (at least 10 characters).'),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Snehil' },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'invalid-email' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('shows loading state, submits valid data, and clears form only after success', async () => {
    let resolveFetch!: (val: Response) => void;
    const fetchPromise = new Promise<Response>((resolve) => {
      resolveFetch = resolve;
    });

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockReturnValue(fetchPromise);

    render(<Contact />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Recruiter Name' },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'recruiter@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/Subject/i), {
      target: { value: 'ML Engineer Internship' },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'We liked your portfolio and want to connect with you.' },
    });

    const submitBtn = screen.getByRole('button', { name: /Send Message/i });
    fireEvent.click(submitBtn);

    expect(screen.getByText('Sending Message...')).toBeInTheDocument();
    expect(submitBtn).toBeDisabled();

    // Prevent duplicate submission while loading
    fireEvent.click(submitBtn);
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    resolveFetch(
      new Response(
        JSON.stringify({
          ok: true,
          message: "Your message has been sent successfully! I'll get back to you soon.",
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    await waitFor(() => {
      expect(
        screen.getByText(
          "Your message has been sent successfully! I'll get back to you soon.",
        ),
      ).toBeInTheDocument();
    });

    // Form resets after success
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue('');
    expect(screen.getByLabelText(/Email Address/i)).toHaveValue('');
    expect(screen.getByLabelText(/Subject/i)).toHaveValue('');
    expect(screen.getByLabelText(/Message/i)).toHaveValue('');
  });

  it('displays failure message and preserves form fields when backend/network fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network down'));

    render(<Contact />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Recruiter Name' },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'recruiter@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/Subject/i), {
      target: { value: 'ML Engineer Internship' },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'Testing failure state without losing user input.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

    await waitFor(() => {
      expect(
        screen.getByText('Unable to send your message right now. Please try again later.'),
      ).toBeInTheDocument();
    });

    // Form must NOT clear on failure
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue('Recruiter Name');
    expect(screen.getByLabelText(/Email Address/i)).toHaveValue('recruiter@example.com');
    expect(screen.getByLabelText(/Subject/i)).toHaveValue('ML Engineer Internship');
    expect(screen.getByLabelText(/Message/i)).toHaveValue(
      'Testing failure state without losing user input.',
    );
  });
});

describe('Redesigned ProfileModule', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders actual profile image, bio, and View Profile LinkedIn link without header metadata', () => {
    render(<ProfileModule />);

    expect(screen.queryByText('SP // PROFILE_MODULE')).not.toBeInTheDocument();
    expect(screen.queryByText('v2026.1')).not.toBeInTheDocument();

    const img = screen.getByRole('img', { name: 'Snehil Priyam' });
    expect(img).toHaveAttribute('src', '/assets/images/Profile.png');
    expect(img.className).toContain('object-cover');

    expect(screen.getByText('Snehil Priyam')).toBeInTheDocument();
    expect(
      screen.getByText('Python Developer | AI/ML Enthusiast'),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Building intelligent applications with Python, Machine Learning and AI.',
      ),
    ).toBeInTheDocument();

    const viewProfile = screen.getByRole('link', { name: /View Profile/i });
    expect(viewProfile).toHaveAttribute(
      'href',
      'https://linkedin.com/in/snehil-priyam-42165126a',
    );
    expect(viewProfile).toHaveAttribute('target', '_blank');
    expect(viewProfile).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
