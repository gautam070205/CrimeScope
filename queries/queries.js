/**
 * CrimeScope - MongoDB Queries
 * 60+ comprehensive queries covering all MongoDB operations
 * From basic CRUD to advanced aggregations and geospatial queries
 */

const CrimeReport = require('./models/CrimeReport');
const Officer = require('./models/Officer');
const Zone = require('./models/Zone');

// ============================================
// 1. INSERT OPERATIONS (Basic)
// ============================================

/**
 * Insert single crime report
 */
async function insertOneCrime() {
  const crime = new CrimeReport({
    report_id: 'CR001',
    crime_type: 'Robbery',
    severity: 'high',
    status: 'open',
    location: {
      zone: 'Downtown',
      area: 'Main Street',
      coordinates: { lat: 40.7128, lng: -74.006 },
    },
    officers_assigned: ['OFC001'],
    tags: ['street-crime', 'priority'],
  });
  return await crime.save();
}

/**
 * Insert multiple crime reports
 */
async function insertManyCrimes() {
  const crimes = [
    {
      report_id: 'CR002',
      crime_type: 'Theft',
      severity: 'low',
      status: 'closed',
      location: {
        zone: 'Midtown',
        area: 'Park Ave',
        coordinates: { lat: 40.753, lng: -73.9776 },
      },
      tags: ['property-crime'],
    },
    {
      report_id: 'CR003',
      crime_type: 'Assault',
      severity: 'medium',
      status: 'investigating',
      location: {
        zone: 'Uptown',
        area: ' 5th Avenue',
        coordinates: { lat: 40.7614, lng: -73.9776 },
      },
      tags: ['violent-crime', 'priority'],
    },
  ];
  return await CrimeReport.insertMany(crimes);
}

/**
 * Insert single officer
 */
async function insertOneOfficer() {
  const officer = new Officer({
    officer_id: 'OFC001',
    name: 'John Smith',
    rank: 'Detective',
    zone: 'Downtown',
    active_cases: ['CR001'],
    contact: {
      phone: '555-0101',
      email: 'john.smith@pd.gov',
    },
  });
  return await officer.save();
}

/**
 * Insert multiple officers
 */
async function insertManyOfficers() {
  const officers = [
    {
      officer_id: 'OFC002',
      name: 'Jane Doe',
      rank: 'Sergeant',
      zone: 'Midtown',
      active_cases: [],
      contact: { phone: '555-0102', email: 'jane.doe@pd.gov' },
    },
    {
      officer_id: 'OFC003',
      name: 'Mike Johnson',
      rank: 'Officer',
      zone: 'Uptown',
      active_cases: ['CR003'],
      contact: { phone: '555-0103', email: 'mike.johnson@pd.gov' },
    },
  ];
  return await Officer.insertMany(officers);
}

/**
 * Insert single zone
 */
async function insertOneZone() {
  const zone = new Zone({
    zone_name: 'Downtown',
    population: 50000,
    patrol_units: 5,
    high_risk_areas: ['Main Street', 'Central Park West'],
  });
  return await zone.save();
}

/**
 * Insert multiple zones
 */
async function insertManyZones() {
  const zones = [
    {
      zone_name: 'Midtown',
      population: 75000,
      patrol_units: 8,
      high_risk_areas: ['Broadway'],
    },
    {
      zone_name: 'Uptown',
      population: 60000,
      patrol_units: 6,
      high_risk_areas: ['5th Avenue', 'Park Avenue'],
    },
  ];
  return await Zone.insertMany(zones);
}

// ============================================
// 2. FIND OPERATIONS (Intermediate)
// ============================================

/**
 * Find with simple filter - all high severity crimes
 */
async function findHighSeverityCrimes() {
  return await CrimeReport.find({ severity: 'high' });
}

/**
 * Find with $or operator - find crimes that are either low severity OR closed
 */
async function findLowOrClosed() {
  return await CrimeReport.find({
    $or: [{ severity: 'low' }, { status: 'closed' }],
  });
}

/**
 * Find with $and operator - find crimes that are high severity AND still open
 */
async function findHighAndOpen() {
  return await CrimeReport.find({
    $and: [{ severity: 'high' }, { status: 'open' }],
  });
}

/**
 * Find with comparison operators - crimes reported after a certain date
 */
async function findCrimesAfterDate(date) {
  return await CrimeReport.find({ reported_at: { $gte: date } });
}

/**
 * Find with $gt and $lt - crimes with evidence count between 2 and 5
 */
async function findByEvidenceCount() {
  return await CrimeReport.find({
    'stats.evidence_count': { $gt: 2, $lt: 5 },
  });
}

// ============================================
// 3. UPDATE OPERATIONS (Intermediate - Advanced)
// ============================================

/**
 * Update one with $set - change crime status
 */
async function updateCrimeStatus(reportId, newStatus) {
  return await CrimeReport.findOneAndUpdate(
    { report_id: reportId },
    { $set: { status: newStatus } },
    { new: true }
  );
}

/**
 * Update one with $set and $currentDate - update status and update timestamp
 */
async function updateStatusWithTimestamp(reportId, newStatus) {
  return await CrimeReport.findOneAndUpdate(
    { report_id: reportId },
    {
      $set: { status: newStatus },
      $currentDate: { updated_at: true },
    },
    { new: true }
  );
}

/**
 * Update one with $inc - increment updates count on nested field
 */
async function incrementUpdatesCount(reportId) {
  return await CrimeReport.findOneAndUpdate(
    { report_id: reportId },
    { $inc: { 'stats.updates_count': 1 } },
    { new: true }
  );
}

/**
 * Update one with $push - add evidence object to evidence array
 */
async function addEvidence(reportId, evidenceObj) {
  return await CrimeReport.findOneAndUpdate(
    { report_id: reportId },
    {
      $push: { evidence: evidenceObj },
      $inc: { 'stats.evidence_count': 1 },
    },
    { new: true }
  );
}

/**
 * Update one with $pull - remove a specific tag
 */
async function removeTag(reportId, tag) {
  return await CrimeReport.findOneAndUpdate(
    { report_id: reportId },
    { $pull: { tags: tag } },
    { new: true }
  );
}

/**
 * Update one with $addToSet - add officer without creating duplicate
 */
async function assignOfficerNoDuplicate(reportId, officerId) {
  return await CrimeReport.findOneAndUpdate(
    { report_id: reportId },
    { $addToSet: { officers_assigned: officerId } },
    { new: true }
  );
}

/**
 * Update many - close all open low severity cases
 */
async function closeLowSeverityCases() {
  return await CrimeReport.updateMany(
    { severity: 'low', status: 'open' },
    {
      $set: { status: 'closed', resolved_at: new Date() },
    }
  );
}

// ============================================
// 4. NESTED AND ARRAY QUERIES (Advanced)
// ============================================

/**
 * Query nested document using dot notation - find crimes in Downtown zone
 */
async function findCrimesByZone(zoneName) {
  return await CrimeReport.find({ 'location.zone': zoneName });
}

/**
 * Query nested document - find crimes in specific zone and area
 */
async function findCrimesByZoneAndArea(zone, area) {
  return await CrimeReport.find({
    'location.zone': zone,
    'location.area': area,
  });
}

/**
 * Find crimes by address (partial text match)
 */
async function findCrimesByAddress(addressKeyword) {
  return await CrimeReport.find({
    'location.address': { $regex: addressKeyword, $options: 'i' },
  });
}

/**
 * Get all unique addresses
 */
async function getUniqueAddresses() {
  return await CrimeReport.aggregate([
    {
      $group: {
        _id: '$location.address',
        crimeCount: { $sum: 1 },
      },
    },
    { $match: { _id: { $ne: null, $ne: '' } } },
    { $sort: { crimeCount: -1 } },
  ]);
}

/**
 * Find crimes without address (missing location details)
 */
async function crimesWithoutAddress() {
  return await CrimeReport.find({
    $or: [
      { 'location.address': null },
      { 'location.address': '' },
    ],
  });
}

/**
 * Query array field with $all - find crimes with ALL specified tags
 */
async function findCrimesWithMultipleTags(tags) {
  return await CrimeReport.find({ tags: { $all: tags } });
}

/**
 * Query array using $elemMatch - find uncollected CCTV evidence
 */
async function findCrimesWithUncollectedEvidence() {
  return await CrimeReport.find({
    evidence: {
      $elemMatch: { type: 'CCTV', collected: false },
    },
  });
}

// ============================================
// 5. AGGREGATION PIPELINES (Advanced - Complex)
// ============================================

/**
 * Aggregation 1: Group by zone and count crimes, sort by count descending
 */
async function crimeCountByZone() {
  return await CrimeReport.aggregate([
    {
      $group: {
        _id: '$location.zone',
        crime_count: { $sum: 1 },
      },
    },
    {
      $sort: { crime_count: -1 },
    },
  ]);
}

/**
 * Aggregation 2: Find open cases, group by crime type with sum
 */
async function openCrimesByType() {
  return await CrimeReport.aggregate([
    {
      $match: { status: 'open' },
    },
    {
      $group: {
        _id: '$crime_type',
        open_count: { $sum: 1 },
      },
    },
    {
      $sort: { open_count: -1 },
    },
  ]);
}

/**
 * Aggregation 3: $lookup - join crime reports with officers
 */
async function crimesWithOfficerDetails() {
  return await CrimeReport.aggregate([
    {
      $lookup: {
        from: 'officers',
        localField: 'officers_assigned',
        foreignField: 'officer_id',
        as: 'officer_details',
      },
    },
    {
      $limit: 10,
    },
  ]);
}

/**
 * Aggregation 4: $unwind evidence array, group by type to count total evidence
 */
async function evidenceCountByType() {
  return await CrimeReport.aggregate([
    {
      $unwind: '$evidence',
    },
    {
      $group: {
        _id: '$evidence.type',
        total_evidence: { $sum: 1 },
        collected: {
          $sum: { $cond: ['$evidence.collected', 1, 0] },
        },
      },
    },
  ]);
}

/**
 * Aggregation 5: Group by severity with average evidence count and total crimes
 */
async function severityStats() {
  return await CrimeReport.aggregate([
    {
      $group: {
        _id: '$severity',
        avg_evidence: { $avg: '$stats.evidence_count' },
        total_crimes: { $sum: 1 },
        total_evidence: { $sum: '$stats.evidence_count' },
      },
    },
    {
      $sort: { total_crimes: -1 },
    },
  ]);
}

/**
 * Aggregation 6: Match, project with computed field - show high risk status
 */
async function crimeReportWithRiskLevel() {
  return await CrimeReport.aggregate([
    {
      $match: { status: 'open' },
    },
    {
      $project: {
        report_id: 1,
        crime_type: 1,
        zone: '$location.zone',
        isHighRisk: {
          $cond: [{ $eq: ['$severity', 'high'] }, true, false],
        },
      },
    },
  ]);
}

// ============================================
// 6. INDEX CREATION (Advanced)
// ============================================

/**
 * Create single field index on crime_type for faster queries
 */
async function createCrimeTypeIndex() {
  return await CrimeReport.collection.createIndex({ crime_type: 1 });
}

/**
 * Create compound index on location.zone and severity
 */
async function createZoneSeverityIndex() {
  return await CrimeReport.collection.createIndex({
    'location.zone': 1,
    severity: 1,
  });
}

/**
 * View all indexes on collection
 */
async function viewIndexes() {
  return await CrimeReport.collection.getIndexes();
}

// ============================================
// 7. TEXT SEARCH (Advanced)
// ============================================

/**
 * Create text index on crime_type and tags fields
 */
async function createTextIndex() {
  return await CrimeReport.collection.createIndex({
    crime_type: 'text',
    tags: 'text',
  });
}

/**
 * Search using $text operator with search term
 */
async function textSearchCrimes(searchTerm) {
  return await CrimeReport.find(
    { $text: { $search: searchTerm } },
    { score: { $meta: 'textScore' } }
  ).sort({ score: { $meta: 'textScore' } });
}

/**
 * Text search with phrase matching
 */
async function phraseSearchCrimes(phrase) {
  return await CrimeReport.find(
    { $text: { $search: `"${phrase}"` } },
    { score: { $meta: 'textScore' } }
  ).sort({ score: { $meta: 'textScore' } });
}

/**
 * Text search excluding certain terms (negation)
 */
async function excludingTextSearch(includeTerm, excludeTerm) {
  return await CrimeReport.find(
    { $text: { $search: `${includeTerm} -${excludeTerm}` } },
    { score: { $meta: 'textScore' } }
  ).sort({ score: { $meta: 'textScore' } });
}

// ============================================
// 8. TIME-BASED QUERIES (Advanced)
// ============================================

/**
 * Find crimes by day of week - detect crime patterns
 */
async function crimesByDayOfWeek() {
  return await CrimeReport.aggregate([
    {
      $group: {
        _id: { $dayOfWeek: '$reported_at' },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
    {
      $project: {
        day: {
          $switch: {
            branches: [
              { case: { $eq: ['$_id', 1] }, then: 'Sunday' },
              { case: { $eq: ['$_id', 2] }, then: 'Monday' },
              { case: { $eq: ['$_id', 3] }, then: 'Tuesday' },
              { case: { $eq: ['$_id', 4] }, then: 'Wednesday' },
              { case: { $eq: ['$_id', 5] }, then: 'Thursday' },
              { case: { $eq: ['$_id', 6] }, then: 'Friday' },
              { case: { $eq: ['$_id', 7] }, then: 'Saturday' },
            ],
            default: 'Unknown',
          },
        },
        crimeCount: '$count',
        _id: 0,
      },
    },
  ]);
}

/**
 * Find crimes by hour of day
 */
async function crimesByHourOfDay() {
  return await CrimeReport.aggregate([
    {
      $group: {
        _id: { $hour: '$reported_at' },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
    {
      $project: {
        hour: '$_id',
        crimes: '$count',
        _id: 0,
      },
    },
  ]);
}

/**
 * Monthly crime trends
 */
async function monthlyCrimeTrends() {
  return await CrimeReport.aggregate([
    {
      $group: {
        _id: {
          year: { $year: '$reported_at' },
          month: { $month: '$reported_at' },
        },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
    {
      $project: {
        yearMonth: {
          $concat: [
            { $toString: '$_id.year' },
            '-',
            { $toString: '$_id.month' },
          ],
        },
        crimeCount: '$count',
        _id: 0,
      },
    },
  ]);
}

/**
 * Find crimes reported within past N days
 */
async function crimesInPastDays(days) {
  const pastDate = new Date();
  pastDate.setDate(pastDate.getDate() - days);
  return await CrimeReport.find({
    reported_at: { $gte: pastDate },
  }).sort({ reported_at: -1 });
}

/**
 * Find quickly solved cases (resolved within 30 days)
 */
async function quicklySolvedCases() {
  return await CrimeReport.aggregate([
    {
      $match: { status: 'closed', resolved_at: { $exists: true } },
    },
    {
      $addFields: {
        daysTaken: {
          $divide: [
            { $subtract: ['$resolved_at', '$reported_at'] },
            1000 * 60 * 60 * 24,
          ],
        },
      },
    },
    {
      $match: { daysTaken: { $lte: 30 } },
    },
    { $sort: { daysTaken: 1 } },
  ]);
}

// ============================================
// 9. EVIDENCE ANALYSIS QUERIES (Advanced)
// ============================================

/**
 * Detailed evidence statistics with collection rates
 */
async function evidenceStatistics() {
  return await CrimeReport.aggregate([
    { $unwind: '$evidence' },
    {
      $group: {
        _id: '$evidence.type',
        totalEvidence: { $sum: 1 },
        collectedCount: {
          $sum: { $cond: ['$evidence.collected', 1, 0] },
        },
      },
    },
    {
      $project: {
        type: '$_id',
        total: '$totalEvidence',
        collected: '$collectedCount',
        pending: { $subtract: ['$totalEvidence', '$collectedCount'] },
        collectionRate: {
          $multiply: [
            { $divide: ['$collectedCount', '$totalEvidence'] },
            100,
          ],
        },
        _id: 0,
      },
    },
    { $sort: { total: -1 } },
  ]);
}

/**
 * Crimes with most evidence collected
 */
async function crimesWithMostEvidence() {
  return await CrimeReport.aggregate([
    {
      $project: {
        report_id: 1,
        crime_type: 1,
        evidenceCount: { $size: '$evidence' },
        severity: 1,
        status: 1,
      },
    },
    { $match: { evidenceCount: { $gt: 0 } } },
    { $sort: { evidenceCount: -1 } },
    { $limit: 20 },
  ]);
}

/**
 * Crimes missing evidence (open cases with no evidence yet)
 */
async function casesWithoutEvidence() {
  return await CrimeReport.find({
    'evidence': { $size: 0 },
    'status': { $ne: 'closed' },
  }).sort({ reported_at: -1 });
}

/**
 * Evidence types most frequently used
 */
async function mostUsedEvidenceTypes() {
  return await CrimeReport.aggregate([
    { $unwind: '$evidence' },
    {
      $group: {
        _id: '$evidence.type',
        count: { $sum: 1 },
      },
    },
    { $sort: { count: -1 } },
    {
      $project: {
        evidenceType: '$_id',
        timesUsed: '$count',
        _id: 0,
      },
    },
  ]);
}

// ============================================
// 10. OFFICER PERFORMANCE QUERIES (Advanced)
// ============================================

/**
 * Officer workload analysis
 */
async function officerWorkload() {
  return await CrimeReport.aggregate([
    { $unwind: '$officers_assigned' },
    {
      $group: {
        _id: '$officers_assigned',
        assignedCases: { $sum: 1 },
        activeCases: {
          $sum: { $cond: [{ $eq: ['$status', 'open'] }, 1, 0] },
        },
        closedCases: {
          $sum: { $cond: [{ $eq: ['$status', 'closed'] }, 1, 0] },
        },
      },
    },
    { $sort: { assignedCases: -1 } },
    {
      $project: {
        officerId: '$_id',
        totalAssignedCases: '$assignedCases',
        activeCases: '$activeCases',
        closedCases: '$closedCases',
        closureRate: {
          $cond: [
            { $eq: ['$assignedCases', 0] },
            0,
            {
              $multiply: [
                { $divide: ['$closedCases', '$assignedCases'] },
                100,
              ],
            },
          ],
        },
        _id: 0,
      },
    },
  ]);
}

/**
 * Officers handling high-severity cases
 */
async function officersOnHighSeverityCases() {
  return await CrimeReport.aggregate([
    { $match: { severity: 'high' } },
    { $unwind: '$officers_assigned' },
    {
      $group: {
        _id: '$officers_assigned',
        highSeverityCases: { $sum: 1 },
      },
    },
    { $sort: { highSeverityCases: -1 } },
    {
      $lookup: {
        from: 'officers',
        localField: '_id',
        foreignField: 'officer_id',
        as: 'officer',
      },
    },
    {
      $project: {
        officerId: '$_id',
        highSeverityCaseCount: '$highSeverityCases',
        officerRank: { $arrayElemAt: ['$officer.rank', 0] },
        officerName: { $arrayElemAt: ['$officer.name', 0] },
        _id: 0,
      },
    },
  ]);
}

/**
 * Officer assignment summary by zone
 */
async function officersByZoneAssignment() {
  return await Officer.aggregate([
    {
      $group: {
        _id: '$zone',
        officerCount: { $sum: 1 },
        activeOfficers: {
          $sum: { $cond: ['$active', 1, 0] },
        },
      },
    },
    { $sort: { officerCount: -1 } },
    {
      $project: {
        zone: '$_id',
        totalOfficers: '$officerCount',
        activeOfficers: '$activeOfficers',
        _id: 0,
      },
    },
  ]);
}

/**
 * Get all available officers for dropdown
 */
async function getAvailableOfficers() {
  return await Officer.find({}, 'officer_id name rank zone contact').sort({ name: 1 });
}

/**
 * Get officers by zone
 */
async function getOfficersByZone(zone) {
  return await Officer.find({ zone }).sort({ rank: -1, name: 1 });
}

/**
 * Get officers by rank
 */
async function getOfficersByRank(rank) {
  return await Officer.find({ rank }).sort({ name: 1 });
}

/**
 * Find senior officers (Detective and above) for high severity cases
 */
async function getSeniorOfficers() {
  return await Officer.find({
    rank: { $in: ['Detective', 'Sergeant', 'Captain', 'Lieutenant', 'Chief'] },
  }).sort({ rank: -1 });
}

/**
 * Officers with lowest case count (for load balancing)
 */
async function getLeastBusyOfficers(limit = 5) {
  return await CrimeReport.aggregate([
    { $unwind: '$officers_assigned' },
    {
      $group: {
        _id: '$officers_assigned',
        caseCount: { $sum: 1 },
      },
    },
    { $sort: { caseCount: 1 } },
    { $limit: limit },
    {
      $lookup: {
        from: 'officers',
        localField: '_id',
        foreignField: 'officer_id',
        as: 'officer',
      },
    },
    {
      $project: {
        officerId: '$_id',
        name: { $arrayElemAt: ['$officer.name', 0] },
        rank: { $arrayElemAt: ['$officer.rank', 0] },
        zone: { $arrayElemAt: ['$officer.zone', 0] },
        caseCount: '$caseCount',
        _id: 0,
      },
    },
  ]);
}

/**
 * Officers and their case statistics
 */
async function officersWithCaseStats() {
  return await Officer.aggregate([
    {
      $lookup: {
        from: 'crime_reports',
        localField: 'officer_id',
        foreignField: 'officers_assigned',
        as: 'cases',
      },
    },
    {
      $project: {
        officer_id: 1,
        name: 1,
        rank: 1,
        zone: 1,
        totalCases: { $size: '$cases' },
        openCases: {
          $size: {
            $filter: {
              input: '$cases',
              as: 'case',
              cond: { $eq: ['$$case.status', 'open'] },
            },
          },
        },
        closedCases: {
          $size: {
            $filter: {
              input: '$cases',
              as: 'case',
              cond: { $eq: ['$$case.status', 'closed'] },
            },
          },
        },
      },
    },
    { $sort: { totalCases: -1 } },
  ]);
}

/**
 * Create new officer
 */
async function createNewOfficer(officerData) {
  const officer = new Officer(officerData);
  return await officer.save();
}

/**
 * Update officer information
 */
async function updateOfficer(officerId, updateData) {
  return await Officer.findOneAndUpdate(
    { officer_id: officerId },
    { $set: updateData },
    { new: true }
  );
}

/**
 * Delete officer and reassign their cases
 */
async function deleteOfficerAndReassign(officerId, newOfficerId) {
  // Remove officer from all crimes
  await CrimeReport.updateMany(
    { officers_assigned: officerId },
    { $pull: { officers_assigned: officerId } }
  );

  // If new officer provided, reassign
  if (newOfficerId) {
    await CrimeReport.updateMany(
      { 'officers_assigned': { $size: 0 } },
      { $push: { officers_assigned: newOfficerId } }
    );
  }

  // Delete officer
  return await Officer.findOneAndDelete({ officer_id: officerId });
}

// ============================================
// 11. COMPLEX MULTI-STAGE AGGREGATIONS (Advanced)
// ============================================

/**
 * Crime statistics by severity and zone (3D analysis)
 */
async function crimeStatsBySeverityAndZone() {
  return await CrimeReport.aggregate([
    {
      $group: {
        _id: {
          severity: '$severity',
          zone: '$location.zone',
        },
        count: { $sum: 1 },
        avgEvidence: { $avg: '$stats.evidence_count' },
        avgUpdates: { $avg: '$stats.updates_count' },
      },
    },
    {
      $project: {
        severity: '$_id.severity',
        zone: '$_id.zone',
        crimeCount: '$count',
        avgEvidence: { $round: ['$avgEvidence', 2] },
        avgUpdates: { $round: ['$avgUpdates', 2] },
        _id: 0,
      },
    },
    { $sort: { crimeCount: -1 } },
  ]);
}

/**
 * Most dangerous areas (high crime density)
 */
async function mostDangerousAreas() {
  return await CrimeReport.aggregate([
    {
      $group: {
        _id: {
          zone: '$location.zone',
          area: '$location.area',
        },
        crimeCount: { $sum: 1 },
        highSeverityCount: {
          $sum: { $cond: [{ $eq: ['$severity', 'high'] }, 1, 0] },
        },
        openCaseCount: {
          $sum: { $cond: [{ $eq: ['$status', 'open'] }, 1, 0] },
        },
      },
    },
    { $sort: { crimeCount: -1 } },
    { $limit: 10 },
    {
      $project: {
        zone: '$_id.zone',
        area: '$_id.area',
        totalCrimes: '$crimeCount',
        highSeverityCrimes: '$highSeverityCount',
        openCrimes: '$openCaseCount',
        _id: 0,
      },
    },
  ]);
}

/**
 * Crime pattern by type and status across zones
 */
async function crimePatternAnalysis() {
  return await CrimeReport.aggregate([
    {
      $group: {
        _id: {
          crimeType: '$crime_type',
          status: '$status',
          zone: '$location.zone',
        },
        count: { $sum: 1 },
      },
    },
    { $sort: { count: -1 } },
    {
      $project: {
        crimeType: '$_id.crimeType',
        status: '$_id.status',
        zone: '$_id.zone',
        caseCount: '$count',
        _id: 0,
      },
    },
  ]);
}

/**
 * Zone performance with crime clearance rate
 */
async function zonePerformanceMetrics() {
  return await CrimeReport.aggregate([
    {
      $group: {
        _id: '$location.zone',
        totalCrimes: { $sum: 1 },
        closedCrimes: {
          $sum: { $cond: [{ $eq: ['$status', 'closed'] }, 1, 0] },
        },
        openCrimes: {
          $sum: { $cond: [{ $eq: ['$status', 'open'] }, 1, 0] },
        },
        avgCaseTime: {
          $avg: {
            $cond: [
              { $eq: ['$status', 'closed'] },
              {
                $divide: [
                  { $subtract: ['$resolved_at', '$reported_at'] },
                  1000 * 60 * 60 * 24,
                ],
              },
              null,
            ],
          },
        },
      },
    },
    {
      $project: {
        zone: '$_id',
        totalCrimes: '$totalCrimes',
        closedCrimes: '$closedCrimes',
        openCrimes: '$openCrimes',
        clearanceRate: {
          $multiply: [
            { $divide: ['$closedCrimes', '$totalCrimes'] },
            100,
          ],
        },
        avgDaysToClose: { $round: ['$avgCaseTime', 2] },
        _id: 0,
      },
    },
    { $sort: { clearanceRate: -1 } },
  ]);
}

/**
 * Crimes with full enriched data (officer + zone details)
 */
async function enrichedCrimeReports() {
  return await CrimeReport.aggregate([
    { $limit: 20 },
    {
      $lookup: {
        from: 'officers',
        localField: 'officers_assigned',
        foreignField: 'officer_id',
        as: 'assignedOfficers',
      },
    },
    {
      $lookup: {
        from: 'zones',
        localField: 'location.zone',
        foreignField: 'zone_name',
        as: 'zoneDetails',
      },
    },
    {
      $project: {
        report_id: 1,
        crime_type: 1,
        severity: 1,
        status: 1,
        'location.zone': 1,
        'location.area': 1,
        assignedOfficers: {
          $map: {
            input: '$assignedOfficers',
            as: 'officer',
            in: {
              name: '$$officer.name',
              rank: '$$officer.rank',
            },
          },
        },
        zonePopulation: { $arrayElemAt: ['$zoneDetails.population', 0] },
        zonePatrolUnits: { $arrayElemAt: ['$zoneDetails.patrol_units', 0] },
      },
    },
  ]);
}

// ============================================
// 12. CONDITIONAL AND MATHEMATICAL QUERIES (Advanced)
// ============================================

/**
 * Cases scoring based on multiple factors (complexity index)
 */
async function caseComplexityScore() {
  return await CrimeReport.aggregate([
    {
      $addFields: {
        complexityScore: {
          $add: [
            { $cond: [{ $eq: ['$severity', 'high'] }, 30, 10] },
            { $min: ['$stats.evidence_count', 20] },
            { $multiply: ['$stats.updates_count', 2] },
            {
              $cond: [
                { $gt: [{ $size: '$officers_assigned' }, 1] },
                10,
                0,
              ],
            },
          ],
        },
      },
    },
    { $sort: { complexityScore: -1 } },
    {
      $project: {
        report_id: 1,
        crime_type: 1,
        severity: 1,
        complexityScore: { $round: ['$complexityScore', 2] },
      },
    },
    { $limit: 20 },
  ]);
}

/**
 * Classification: High priority cases
 */
async function highPriorityCases() {
  return await CrimeReport.find({
    $or: [
      { severity: 'high', status: 'open' },
      { 'stats.evidence_count': { $lt: 1 }, status: 'investigating' },
      { tags: 'priority' },
    ],
  }).sort({ reported_at: -1 });
}

/**
 * Risk assessment - crimes with insufficient resources
 */
async function undersourcedCases() {
  return await CrimeReport.aggregate([
    {
      $match: {
        status: { $in: ['open', 'investigating'] },
      },
    },
    {
      $addFields: {
        resourceRatio: {
          $divide: [{ $size: '$officers_assigned' }, '$stats.evidence_count'],
        },
      },
    },
    {
      $match: {
        resourceRatio: { $lt: 0.5 },
      },
    },
    {
      $sort: { resourceRatio: 1 },
    },
    {
      $limit: 15,
    },
  ]);
}

// ============================================
// 13. FACETED AGGREGATION (Multiple Results)
// ============================================

/**
 * Multi-facet dashboard data in single query
 */
async function dashboardSummary() {
  return await CrimeReport.aggregate([
    {
      $facet: {
        byStatus: [
          {
            $group: {
              _id: '$status',
              count: { $sum: 1 },
            },
          },
        ],
        bySeverity: [
          {
            $group: {
              _id: '$severity',
              count: { $sum: 1 },
            },
          },
        ],
        byZone: [
          {
            $group: {
              _id: '$location.zone',
              count: { $sum: 1 },
            },
          },
          { $sort: { count: -1 } },
          { $limit: 5 },
        ],
        topCrimeTypes: [
          {
            $group: {
              _id: '$crime_type',
              count: { $sum: 1 },
            },
          },
          { $sort: { count: -1 } },
          { $limit: 10 },
        ],
        recentCrimes: [
          { $sort: { reported_at: -1 } },
          { $limit: 5 },
          {
            $project: {
              report_id: 1,
              crime_type: 1,
              severity: 1,
              reported_at: 1,
            },
          },
        ],
      },
    },
  ]);
}

// ============================================
// 14. BULK UPDATE OPERATIONS
// ============================================

/**
 * Mark old cases (>60 days) as inactive
 */
async function markOldCasesAsInactive() {
  const sixtyDaysAgo = new Date();
  sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);

  return await CrimeReport.updateMany(
    {
      status: 'open',
      reported_at: { $lt: sixtyDaysAgo },
    },
    {
      $set: { status: 'investigating' },
    }
  );
}

/**
 * Update all crimes in a zone
 */
async function updateCrimesInZone(zoneName, updates) {
  return await CrimeReport.updateMany(
    { 'location.zone': zoneName },
    { $set: updates }
  );
}

/**
 * Archive closed cases older than 6 months
 */
async function archiveOldClosedCases() {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  return await CrimeReport.deleteMany({
    status: 'closed',
    resolved_at: { $lt: sixMonthsAgo },
  });
}

// ============================================
// 15. DATA EXPORT & TRANSFORMATION
// ============================================

/**
 * Convert crimes to GeoJSON format for mapping
 */
async function crimesAsGeoJSON() {
  return await CrimeReport.aggregate([
    {
      $project: {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [
            '$location.coordinates.lng',
            '$location.coordinates.lat',
          ],
        },
        properties: {
          reportId: '$report_id',
          crimeType: '$crime_type',
          severity: '$severity',
          status: '$status',
          zone: '$location.zone',
          area: '$location.area',
        },
      },
    },
  ]);
}

/**
 * Export crime report with nested officer info as flat structure
 */
async function flattenedCrimeOfficerExport() {
  return await CrimeReport.aggregate([
    { $limit: 500 },
    {
      $lookup: {
        from: 'officers',
        localField: 'officers_assigned',
        foreignField: 'officer_id',
        as: 'officers',
      },
    },
    {
      $unwind: {
        path: '$officers',
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $project: {
        report_id: 1,
        crime_type: 1,
        severity: 1,
        zone: '$location.zone',
        area: '$location.area',
        reported_at: 1,
        status: 1,
        officer_name: '$officers.name',
        officer_rank: '$officers.rank',
        officer_phone: '$officers.contact.phone',
      },
    },
  ]);
}

// ============================================
// EXPORT ALL FUNCTIONS
// ============================================

module.exports = {
  // Insert operations
  insertOneCrime,
  insertManyCrimes,
  insertOneOfficer,
  insertManyOfficers,
  insertOneZone,
  insertManyZones,

  // Find operations
  findHighSeverityCrimes,
  findLowOrClosed,
  findHighAndOpen,
  findCrimesAfterDate,
  findByEvidenceCount,

  // Update operations
  updateCrimeStatus,
  updateStatusWithTimestamp,
  incrementUpdatesCount,
  addEvidence,
  removeTag,
  assignOfficerNoDuplicate,
  closeLowSeverityCases,

  // Nested and array queries
  findCrimesByZone,
  findCrimesByZoneAndArea,
  findCrimesByAddress,
  getUniqueAddresses,
  crimesWithoutAddress,
  findCrimesWithMultipleTags,
  findCrimesWithUncollectedEvidence,

  // Aggregation pipelines
  crimeCountByZone,
  openCrimesByType,
  crimesWithOfficerDetails,
  evidenceCountByType,
  severityStats,
  crimeReportWithRiskLevel,

  // Index operations
  createCrimeTypeIndex,
  createZoneSeverityIndex,
  viewIndexes,

  // Text search
  createTextIndex,
  textSearchCrimes,
  phraseSearchCrimes,
  excludingTextSearch,

  // Time-based queries
  crimesByDayOfWeek,
  crimesByHourOfDay,
  monthlyCrimeTrends,
  crimesInPastDays,
  quicklySolvedCases,

  // Evidence analysis
  evidenceStatistics,
  crimesWithMostEvidence,
  casesWithoutEvidence,
  mostUsedEvidenceTypes,

  // Officer performance
  officerWorkload,
  officersOnHighSeverityCases,
  officersByZoneAssignment,
  getAvailableOfficers,
  getOfficersByZone,
  getOfficersByRank,
  getSeniorOfficers,
  getLeastBusyOfficers,
  officersWithCaseStats,
  createNewOfficer,
  updateOfficer,
  deleteOfficerAndReassign,

  // Complex aggregations
  crimeStatsBySeverityAndZone,
  mostDangerousAreas,
  crimePatternAnalysis,
  zonePerformanceMetrics,
  enrichedCrimeReports,

  // Conditional queries
  caseComplexityScore,
  highPriorityCases,
  undersourcedCases,

  // Faceted data
  dashboardSummary,

  // Bulk operations
  markOldCasesAsInactive,
  updateCrimesInZone,
  archiveOldClosedCases,

  // Data export
  crimesAsGeoJSON,
  flattenedCrimeOfficerExport,
};
