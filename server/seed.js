/**
 * Seed Data Script for CrimeScope
 * Populates the database with sample crime data
 * Run: node seed.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const CrimeReport = require('./models/CrimeReport');
const Officer = require('./models/Officer');
const Zone = require('./models/Zone');

const CRIME_TYPES = [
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

const ZONES = [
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

const AREAS = {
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

const EVIDENCE_TYPES = [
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
];

const OFFICER_RANKS = ['Officer', 'Detective', 'Sergeant', 'Lieutenant', 'Captain', 'Inspector'];

function getRandomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateRandomCoordinates(zone) {
  // Approximate coordinates for different zones (city simulation)
  const baseCoordinates = {
    'Downtown': { lat: 40.7128, lng: -74.006 },
    'Midtown': { lat: 40.753, lng: -73.9776 },
    'Uptown': { lat: 40.7614, lng: -73.9776 },
    'Eastside': { lat: 40.7282, lng: -73.7949 },
    'Westside': { lat: 40.7505, lng: -74.0055 },
    'North District': { lat: 40.8088, lng: -73.9282 },
    'South District': { lat: 40.6892, lng: -74.0445 },
    'Harbor District': { lat: 40.6501, lng: -74.0467 },
    'Industrial Zone': { lat: 40.7549, lng: -73.9840 },
    'Residential Zone': { lat: 40.7830, lng: -73.9712 },
  };

  const base = baseCoordinates[zone] || { lat: 40.7128, lng: -74.006 };
  const offset = 0.05;
  return {
    lat: base.lat + (Math.random() - 0.5) * offset,
    lng: base.lng + (Math.random() - 0.5) * offset,
  };
}

async function seedDatabase() {
  try {
    const mongoURI =
      process.env.MONGODB_URI ||
      'mongodb+srv://jaing7424_db_user:gautam123@cluster0.gy0qj7f.mongodb.net/?appName=Cluster0';

    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('📚 Connected to MongoDB');
    console.log('🧹 Clearing existing data...');

    // Clear existing data
    await CrimeReport.deleteMany({});
    await Officer.deleteMany({});
    await Zone.deleteMany({});

    console.log('✅ Database cleared');

    // Create Zones
    console.log('🏘️  Creating zones...');
    const zones = ZONES.map((zoneName, idx) => ({
      zone_name: zoneName,
      population: Math.floor(Math.random() * 100000) + 20000,
      patrol_units: Math.floor(Math.random() * 15) + 3,
      high_risk_areas: getRandomElement(Object.values(AREAS)).slice(0, 2),
    }));
    await Zone.insertMany(zones);
    console.log(`✅ Created ${zones.length} zones`);

    // Create Officers
    console.log('👮 Creating officers...');
    const officers = [];
    for (let i = 0; i < 30; i++) {
      officers.push({
        officer_id: `OFC${String(i + 1).padStart(4, '0')}`,
        name: `Officer ${String(i + 1).padStart(2, '0')}`,
        rank: getRandomElement(OFFICER_RANKS),
        zone: getRandomElement(ZONES),
        active_cases: [],
        contact: {
          phone: `555-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
          email: `officer${i + 1}@pd.gov`,
        },
      });
    }
    await Officer.insertMany(officers);
    console.log(`✅ Created ${officers.length} officers`);

    // Create Crime Reports
    console.log('🚨 Creating crime reports...');
    const crimes = [];
    const statuses = ['open', 'investigating', 'closed'];
    const severities = ['low', 'medium', 'high'];

    for (let i = 0; i < 50; i++) {
      const zone = getRandomElement(ZONES);
      const area = getRandomElement(AREAS[zone]);
      const crimeType = getRandomElement(CRIME_TYPES);
      const status = getRandomElement(statuses);
      const severity = getRandomElement(severities);
      const reportedDate = new Date();
      reportedDate.setDate(reportedDate.getDate() - Math.floor(Math.random() * 30));

      const crime = {
        report_id: `CR${String(i + 1).padStart(6, '0')}`,
        crime_type: crimeType,
        severity,
        status,
        tags: [
          crimeType.toLowerCase().replace(' ', '-'),
          severity === 'high' ? 'priority' : 'routine',
          zone.toLowerCase().replace(' ', '-'),
        ],
        location: {
          zone,
          area,
          address: `${area}, ${zone} - Coordinates: (${generateRandomCoordinates(zone).lat.toFixed(4)}, ${generateRandomCoordinates(zone).lng.toFixed(4)})`,
          coordinates: generateRandomCoordinates(zone),
        },
        reported_at: reportedDate,
        resolved_at:
          status === 'closed'
            ? new Date(reportedDate.getTime() + Math.random() * 15 * 24 * 60 * 60 * 1000)
            : null,
        officers_assigned: [officers[Math.floor(Math.random() * officers.length)].officer_id],
        evidence: Array.from(
          { length: Math.floor(Math.random() * 5) },
          () => ({
            type: getRandomElement(EVIDENCE_TYPES),
            description: 'Evidence collected during investigation',
            collected: Math.random() > 0.3,
          })
        ),
        stats: {
          updates_count: Math.floor(Math.random() * 10),
          evidence_count: Math.floor(Math.random() * 5),
        },
      };

      crimes.push(crime);
    }

    await CrimeReport.insertMany(crimes);
    console.log(`✅ Created ${crimes.length} crime reports`);

    console.log('\n🎉 Database seeding completed successfully!');
    console.log(`📊 Summary:`);
    console.log(`   - Zones: ${zones.length}`);
    console.log(`   - Officers: ${officers.length}`);
    console.log(`   - Crime Reports: ${crimes.length}`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
}

seedDatabase();
