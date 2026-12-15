export interface EducationEntry {
  id: string;
  level: string;
  institution: string;
  degreeOrBoard: string;
  period: string;
  metricLabel: string;
  metricValue: string;
  isCurrent?: boolean;
  note?: string;
}

export const EDUCATION_SECTION_COPY = {
  heading: 'My Academic Journey',
} as const;

/**
 * Chronological academic milestones (2021 -> 2023 -> 2023–2027).
 */
export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'class-10',
    level: 'Class 10th',
    institution: 'Green Point Academy',
    degreeOrBoard: 'Secondary Education',
    period: 'Completed 2021',
    metricLabel: 'Percentage',
    metricValue: '78.8%',
  },
  {
    id: 'class-12',
    level: 'Class 12th',
    institution: 'Green Point Academy',
    degreeOrBoard: 'Senior Secondary Education',
    period: 'Completed 2023',
    metricLabel: 'Percentage',
    metricValue: '76.4%',

  },
  {
    id: 'btech-vit',
    level: 'Bachelor of Technology (B.Tech)',
    institution: 'VIT Bhopal University',
    degreeOrBoard: 'B.Tech in Computer Science and Engineering',
    period: '2023 – 2027',
    metricLabel: 'Current CGPA',
    metricValue: '8.41',
    isCurrent: true,
  },
];
