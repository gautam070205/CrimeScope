/**
 * CrimeScope Constants
 * Define all crime types, severities, statuses, and zones
 */

export const CRIME_TYPES = [
  'Homicide',
  'Robbery',
  'Assault',
  'Burglary',
  'Theft',
  'Auto Theft',
  'Drug Trafficking',
  'Fraud',
  'Cybercrime',
  'Sexual Assault',
  'Vandalism',
  'Arson',
  'Kidnapping',
  'Money Laundering',
  'Organized Crime',
];

export const SEVERITY_LEVELS = ['low', 'medium', 'high'];

export const CASE_STATUSES = ['open', 'investigating', 'closed'];

export const ZONES = [
  'Downtown',
  'Midtown',
  'Uptown',
  'Eastside',
  'Westside',
  'North District',
  'South District',
  'Harbor District',
  'Industrial Zone',
  'Residential Zone',
];

export const EVIDENCE_TYPES = [
  'CCTV',
  'DNA',
  'Fingerprints',
  'Weapon',
  'Document',
  'Photo',
  'Audio Recording',
  'Video Evidence',
  'Physical Evidence',
  'Witness Statement',
  'Digital Data',
  'Chemical Analysis',
];

export const AREAS = {
  'Downtown': ['Main Street', 'Central Park', 'Business District', 'Court Square'],
  'Midtown': ['Park Avenue', 'Shopping Center', 'Entertainment District', 'Theater Row'],
  'Uptown': ['5th Avenue', 'Museum Mile', 'Upper Park', 'Residential Streets'],
  'Eastside': ['Railroad District', 'Warehouse Row', 'Factory Zone', 'Harbor Front'],
  'Westside': ['Riverside', 'West End', 'Cultural Quarter', 'Arts District'],
  'North District': ['Airport Road', 'Northern Heights', 'Commercial Strip', 'Tech Park'],
  'South District': ['South Station', 'Industrial Park', 'Docks', 'Free Trade Zone'],
  'Harbor District': ['Port Area', 'Marina', 'Waterfront Promenade', 'Shipping District'],
  'Industrial Zone': ['Factory Belt', 'Manufacturing Quarter', 'Logistics Hub', 'Distribution Center'],
  'Residential Zone': ['Suburban Streets', 'Neighborhood Watch', 'School District', 'Parks Area'],
};

export const OFFICER_RANKS = [
  'Officer',
  'Detective',
  'Sergeant',
  'Lieutenant',
  'Captain',
  'Major',
  'Inspector',
  'Chief',
];

export const CRIME_TYPE_DETAILS = {
  'Homicide': {
    severity: 'high',
    description: 'Unlawful killing of a human being',
    color: '#dc2626',
  },
  'Robbery': {
    severity: 'high',
    description: 'Taking property with force or threat',
    color: '#ea580c',
  },
  'Assault': {
    severity: 'medium',
    description: 'Attacking or threatening someone',
    color: '#f97316',
  },
  'Burglary': {
    severity: 'high',
    description: 'Unlawful entry with intent to commit a crime',
    color: '#dc2626',
  },
  'Theft': {
    severity: 'low',
    description: 'Taking someone\'s property without consent',
    color: '#eab308',
  },
  'Auto Theft': {
    severity: 'medium',
    description: 'Stealing a vehicle',
    color: '#f97316',
  },
  'Drug Trafficking': {
    severity: 'high',
    description: 'Illegal distribution of controlled substances',
    color: '#dc2626',
  },
  'Fraud': {
    severity: 'medium',
    description: 'Deception for financial gain',
    color: '#f97316',
  },
  'Cybercrime': {
    severity: 'medium',
    description: 'Criminal activity using computers or internet',
    color: '#f97316',
  },
  'Sexual Assault': {
    severity: 'high',
    description: 'Unwanted sexual contact or activity',
    color: '#dc2626',
  },
  'Vandalism': {
    severity: 'low',
    description: 'Deliberate destruction of property',
    color: '#eab308',
  },
  'Arson': {
    severity: 'high',
    description: 'Intentionally setting fire to property',
    color: '#dc2626',
  },
  'Kidnapping': {
    severity: 'high',
    description: 'Unlawful confinement of a person',
    color: '#dc2626',
  },
  'Money Laundering': {
    severity: 'high',
    description: 'Concealing origin of illegally obtained funds',
    color: '#dc2626',
  },
  'Organized Crime': {
    severity: 'high',
    description: 'Criminal activity conducted by organized groups',
    color: '#dc2626',
  },
};

export const STATUS_LABELS = {
  open: { label: 'Open', color: 'bg-red-600', textColor: 'text-red-200' },
  investigating: { label: 'Investigating', color: 'bg-yellow-600', textColor: 'text-yellow-200' },
  closed: { label: 'Closed', color: 'bg-green-600', textColor: 'text-green-200' },
};

export const SEVERITY_LABELS = {
  high: { label: 'High', color: 'bg-red-600', textColor: 'text-red-200' },
  medium: { label: 'Medium', color: 'bg-yellow-600', textColor: 'text-yellow-200' },
  low: { label: 'Low', color: 'bg-green-600', textColor: 'text-green-200' },
};
