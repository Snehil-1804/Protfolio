export interface PerformanceMetric {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectCollaborator {
  name: string;
  linkedin?: string;
}

export interface ProjectUseCase {
  overview: string;
  problemStatement: string;
  objective?: string;
  approach?: string;
  whyBuilt: string;
  realWorldUseCase: string;
  howItWorks: string;
  inputFeatures?: string;
  mlApproach?: string;
  myContribution: string;
  limitations?: string;
  disclaimer?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle?: string;
  category: string;
  description: string;
  technologies: string[];
  keyFeatures: string[];
  featured?: boolean;
  isDeployed?: boolean;
  previewBadge?: string;
  visualTheme: 'asthma' | 'insurance' | 'movies' | 'mental-health' | 'rqd' | 'askanything';
  performanceMetrics?: PerformanceMetric[];
  algorithm?: string;
  githubUrl: string;
  liveUrl: string;
  isIndividualProject?: boolean;
  collaborators: ProjectCollaborator[];
  thumbnail: string;
  useCase: ProjectUseCase;
}

export const PROJECTS_SECTION_COPY = {
  heading: "Things I've Built",
  subtitle:
    'Some projects where I applied programming, data science, and AI/ML concepts to solve practical problems.',
} as const;

/**
 * Centralized Project Data Structure (Ordered strictly by priority).
 * Update `liveUrl`, `githubUrl`, `thumbnail`, `collaborators`, or details here without touching UI components.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'hriday-vayu',
    title: 'Hriday Vayu – Asthma Risk Prediction',
    category: 'Machine Learning / Healthcare AI',
    description:
      'An ML-powered asthma risk prediction application designed to assess potential asthma risk using a machine learning-based predictive approach.',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Ensemble Learning',
      'Stacking Classifier',
    ],
    keyFeatures: [
      'Asthma risk prediction',
      'Machine learning-based risk assessment',
      'Stacking ensemble model',
      'Interactive deployed application',
    ],
    featured: true,
    isDeployed: true,
    visualTheme: 'asthma',
    algorithm: 'Stacking Ensemble Learning',
    performanceMetrics: [
      { label: 'Overall Accuracy', value: '75%' },
      { label: 'Recall', value: '88.2%', note: 'Reported — verify exact metric before publishing' },
    ],
    githubUrl: '', // Add actual GitHub repository URL here when ready
    liveUrl: 'https://kabirroy12345.github.io/HridyaVayu/',
    collaborators: [
      { name: 'Snehil Priyam', linkedin: 'https://linkedin.com/in/snehil-priyam-42165126a' },
      { name: 'Kabir Roy', linkedin: 'https://www.linkedin.com/in/kabir-roy-01474527a' },
      { name: 'Pulkit Agarwal', linkedin: 'https://www.linkedin.com/in/pulkitag13/' },
      { name: 'Snehal Barnawal', linkedin: 'https://www.linkedin.com/in/snehal-baranwal/' },
      { name: 'Parshv Modi', linkedin: 'https://www.linkedin.com/in/parshv-modi/' },
    ],
    thumbnail: '/assets/images/Project-1.png',
    useCase: {
      overview:
        'Hriday Vayu is an ML-powered asthma risk prediction application built with an ensemble Stacking Classifier to provide preliminary asthma risk assessment.',
      problemStatement:
        'Helping users assess potential asthma risk through a machine learning-based prediction system.',
      objective:
        'Develop an accessible predictive application using ensemble machine learning.',
      approach:
        'Use a Stacking Classifier to combine multiple machine learning models.',
      whyBuilt:
        'To build an accessible, practical healthcare AI interface that leverages ensemble learning for preliminary respiratory risk screening.',
      realWorldUseCase: 'Preliminary risk assessment and awareness.',
      howItWorks:
        'Combines predictions from multiple base machine learning models via a Stacking Classifier meta-learner to evaluate user inputs and output an asthma risk assessment.',
      myContribution:
        'Model training, stacking ensemble pipeline design, evaluation tracking, and deployment setup.',
      disclaimer:
        'Educational and predictive tool only. Hriday Vayu is not a substitute for professional medical diagnosis, clinical advice, or treatment.',
    },
  },
  {
    id: 'medical-insurance-premium-predictor',
    title: 'Medical Insurance Premium Predictor',
    category: 'Machine Learning / Healthcare / Predictive Analytics',
    description:
      'A Python-based machine learning application designed to estimate medical insurance premiums based on relevant user information and input features.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
    keyFeatures: [
      'Medical insurance premium estimation',
      'Machine learning-based predictive modeling',
      'Interactive prediction interface',
      'Deployed web application',
    ],
    isDeployed: true,
    visualTheme: 'insurance',
    githubUrl: '', // Add actual GitHub repository URL here when ready
    liveUrl: 'https://medical-insurance-prediction-55f2.onrender.com/', // Add actual Live Deployment URL here when ready
    isIndividualProject: true,
    collaborators: [
      { name: 'Snehil Priyam', linkedin: 'https://linkedin.com/in/snehil-priyam-42165126a' },
    ],
    thumbnail: '/assets/images/Project-2.png',
    useCase: {
      overview:
        'A Python-based machine learning application built to estimate medical insurance premiums using user-provided information and relevant input features.',
      problemStatement:
        'Estimating medical insurance premiums manually across multiple personal and health-related factors is complex; a predictive ML application provides a fast, structured estimation workflow.',
      objective:
        'Develop and deploy an accessible Python machine learning interface for medical insurance premium estimation.',
      whyBuilt:
        'To apply supervised machine learning workflows to healthcare cost estimation in an intuitive, deployed application.',
      inputFeatures:
        'Configurable — exact input features and dataset columns to be updated in src/data/projects.ts.',
      mlApproach:
        'Configurable — exact machine learning algorithm, preprocessing steps, and evaluation metrics to be updated in src/data/projects.ts.',
      realWorldUseCase:
        'Preliminary medical insurance premium estimation and educational demonstration of healthcare predictive analytics.',
      howItWorks:
        'User-entered attributes are preprocessed and passed into a trained Scikit-learn predictive pipeline to output an estimated medical insurance premium.',
      myContribution:
        'Data preprocessing, model pipeline development, and deployed interactive application.',
      limitations:
        'Model accuracy, dataset scope, and exact feature constraints depend on the underlying training data and should be reviewed alongside real-world underwriting criteria.',
      disclaimer:
        'Educational and predictive estimation tool only. Actual insurance premiums depend on official insurer underwriting policies.',
    },
  },
  {
    id: 'movie-recommendation-system',
    title: 'Multi-Platform Movie Recommendation System',
    category: 'Data Science / Clustering',
    description:
      'A movie recommendation system using Netflix, HBO, and Amazon datasets.',
    technologies: ['Python', 'Pandas', 'NumPy', 'DBSCAN', 'Streamlit'],
    keyFeatures: [
      'Data preprocessing',
      'Clustering-based analysis',
      'Top-5 movie recommendations',
      'Interactive search application',
    ],
    isDeployed: true,
    visualTheme: 'movies',
    githubUrl: 'https://github.com/Snehil-1804/Movie-Recommendation-ystem-using-DBSCAN',
    liveUrl: 'https://movie-recommendation-system-main.onrender.com',
    isIndividualProject: true,
    collaborators: [
      { name: 'Snehil Priyam', linkedin: 'https://linkedin.com/in/snehil-priyam-42165126a' },
    ],
    thumbnail: '',
    useCase: {
      overview:
        'A cross-platform movie discovery and recommendation app unifying catalog datasets from Netflix, HBO, and Amazon.',
      problemStatement:
        'Finding relevant movies across fragmented streaming catalogs is cumbersome without unified metadata clustering.',
      whyBuilt:
        'To combine multi-platform streaming datasets and apply density-based clustering (DBSCAN) inside an interactive Streamlit search interface.',
      realWorldUseCase:
        'Helping viewers discover top-5 similar movie recommendations across multiple streaming platforms in one search flow.',
      howItWorks:
        'Preprocesses and merges Netflix, HBO, and Amazon datasets with Pandas and NumPy, applies DBSCAN clustering for similarity grouping, and surfaces top-5 recommendations through Streamlit.',
      myContribution:
        'Multi-dataset preprocessing, DBSCAN clustering implementation, and Streamlit interactive search UI.',
    },
  },
  // {
  //   id: 'student-mental-health-predictor',
  //   title: 'Student Mental Health Score Predictor',
  //   category: 'Machine Learning / Predictive Analytics',
  //   description:
  //     'Project overview and predictive modeling details to be updated in the centralized projects data file.',
  //   technologies: ['Python'],
  //   keyFeatures: [
  //     'Project features to be updated',
  //     'Configurable use case & metrics',
  //   ],
  //   previewBadge: 'SCORE PREDICTOR',
  //   visualTheme: 'mental-health',
  //   githubUrl: '',
  //   liveUrl: '',
  //   collaborators: [],
  //   thumbnail: '/images/project-4.png',
  //   useCase: {
  //     overview:
  //       'Configurable project entry for Student Mental Health Score Predictor. Add your exact overview, dataset details, and modeling approach in src/data/projects.ts.',
  //     problemStatement: 'Problem statement to be updated.',
  //     whyBuilt: 'Project motivation to be updated.',
  //     realWorldUseCase: 'Real-world use case to be updated.',
  //     howItWorks: 'System architecture and modeling workflow to be updated.',
  //     myContribution: 'Contribution details to be updated.',
  //   },
  // },
  {
    id: 'automated-rqd-calculation',
    title: 'AI-Based Automated RQD Calculation',
    category: 'Computer Vision / Image Processing',
    description:
      'An AI-based computer vision system that automates Rock Quality Designation (RQD) calculations from drill-core box images.',
    technologies: [
      'Python',
      'OpenCV',
      'NumPy',
      'Pandas',
      'Computer Vision',
      'Image Processing',
    ],
    keyFeatures: [
      'Automated core detection',
      'Fracture identification',
      'Length measurement',
      'RQD calculation',
    ],
    previewBadge: 'OPENCV · RQD',
    visualTheme: 'rqd',
    githubUrl: '',
    liveUrl: '',
    isIndividualProject: true,
    collaborators: [
      { name: 'Snehil Priyam', linkedin: 'https://linkedin.com/in/snehil-priyam-42165126a' },
    ],
    thumbnail: '/assets/images/Project-3.jpg',
    useCase: {
      overview:
        'An automated computer vision pipeline that analyzes drill-core box photography to compute Rock Quality Designation (RQD) without manual tape measurements.',
      problemStatement:
        'Manual Rock Quality Designation logging from drill-core boxes is time-consuming, repetitive, and prone to human measurement inconsistency.',
      whyBuilt:
        'To apply OpenCV and numerical image processing to automate geotechnical core inspection and speed up RQD estimation.',
      realWorldUseCase:
        'Geotechnical engineering and geological core logging workflows requiring repeatable RQD measurements from drill-core box imagery.',
      howItWorks:
        'Processes drill-core box images with OpenCV to detect intact core segments, identify fractures, measure segment lengths, and compute the RQD percentage programmatically.',
      myContribution:
        'Computer vision pipeline design, fracture/core detection logic, length measurement, and RQD computation.',
    },
  },
];
