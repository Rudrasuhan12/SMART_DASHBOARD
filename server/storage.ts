import {
  type District,
  type InsertDistrict,
  type NBWDrive,
  type InsertNBWDrive,
  type FirearmsDrive,
  type InsertFirearmsDrive,
  type SandMiningDrive,
  type InsertSandMiningDrive,
  type MissingPersonsDrive,
  type InsertMissingPersonsDrive,
  type NarcoticsDrive,
  type InsertNarcoticsDrive,
  type PendingCasesDrive,
  type InsertPendingCasesDrive,
  type CriminalDrive,
  type InsertCriminalDrive,
  type Conviction,
  type InsertConviction,
  type DistrictPerformance,
  type DriveStatistics,
  type DashboardSummary,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Districts
  getDistricts(): Promise<District[]>;
  getDistrict(id: string): Promise<District | undefined>;
  createDistrict(district: InsertDistrict): Promise<District>;

  // NBW Drives
  getNBWDrives(filters?: { districtId?: string; month?: string; year?: number }): Promise<NBWDrive[]>;
  createNBWDrive(drive: InsertNBWDrive): Promise<NBWDrive>;

  // Firearms Drives
  getFirearmsDrives(filters?: { districtId?: string; month?: string; year?: number }): Promise<FirearmsDrive[]>;
  createFirearmsDrive(drive: InsertFirearmsDrive): Promise<FirearmsDrive>;

  // Sand Mining Drives
  getSandMiningDrives(filters?: { districtId?: string; month?: string; year?: number }): Promise<SandMiningDrive[]>;
  createSandMiningDrive(drive: InsertSandMiningDrive): Promise<SandMiningDrive>;

  // Missing Persons Drives
  getMissingPersonsDrives(filters?: { districtId?: string; month?: string; year?: number }): Promise<MissingPersonsDrive[]>;
  createMissingPersonsDrive(drive: InsertMissingPersonsDrive): Promise<MissingPersonsDrive>;

  // Narcotics Drives
  getNarcoticsDrives(filters?: { districtId?: string; month?: string; year?: number }): Promise<NarcoticsDrive[]>;
  createNarcoticsDrive(drive: InsertNarcoticsDrive): Promise<NarcoticsDrive>;

  // Pending Cases Drives
  getPendingCasesDrives(filters?: { districtId?: string; month?: string; year?: number }): Promise<PendingCasesDrive[]>;
  createPendingCasesDrive(drive: InsertPendingCasesDrive): Promise<PendingCasesDrive>;

  // Criminal Drives
  getCriminalDrives(filters?: { districtId?: string; month?: string; year?: number }): Promise<CriminalDrive[]>;
  createCriminalDrive(drive: InsertCriminalDrive): Promise<CriminalDrive>;

  // Convictions
  getConvictions(filters?: { districtId?: string; month?: string; year?: number }): Promise<Conviction[]>;
  createConviction(conviction: InsertConviction): Promise<Conviction>;

  // Analytics
  getDashboardSummary(): Promise<DashboardSummary>;
  getDistrictPerformance(): Promise<DistrictPerformance[]>;
  getDriveStatistics(driveType: string): Promise<DriveStatistics>;
}

export class MemStorage implements IStorage {
  private districts: Map<string, District>;
  private nbwDrives: Map<string, NBWDrive>;
  private firearmsDrives: Map<string, FirearmsDrive>;
  private sandMiningDrives: Map<string, SandMiningDrive>;
  private missingPersonsDrives: Map<string, MissingPersonsDrive>;
  private narcoticsDrives: Map<string, NarcoticsDrive>;
  private pendingCasesDrives: Map<string, PendingCasesDrive>;
  private criminalDrives: Map<string, CriminalDrive>;
  private convictions: Map<string, Conviction>;

  constructor() {
    this.districts = new Map();
    this.nbwDrives = new Map();
    this.firearmsDrives = new Map();
    this.sandMiningDrives = new Map();
    this.missingPersonsDrives = new Map();
    this.narcoticsDrives = new Map();
    this.pendingCasesDrives = new Map();
    this.criminalDrives = new Map();
    this.convictions = new Map();

    // Seed with sample data
    this.seedSampleData();
  }

  private seedSampleData() {
    // Create sample districts
    const districtNames = [
      "Ganjam", "Khordha", "Cuttack", "Puri", "Balasore",
      "Mayurbhanj", "Sundargarh", "Sambalpur", "Koraput", "Rayagada"
    ];

    districtNames.forEach((name, index) => {
      const id = randomUUID();
      this.districts.set(id, {
        id,
        name,
        description: `${name} District Police`,
      });

      // Create sample NBW drives
      const nbwId = randomUUID();
      this.nbwDrives.set(nbwId, {
        id: nbwId,
        districtId: id,
        month: "November",
        year: 2025,
        totalPending: Math.floor(Math.random() * 200) + 50,
        nbwReceived: Math.floor(Math.random() * 50) + 10,
        executedInGR: Math.floor(Math.random() * 40) + 10,
        executedInST: Math.floor(Math.random() * 30) + 5,
        executedInOther: Math.floor(Math.random() * 20) + 5,
        recalled: Math.floor(Math.random() * 10),
        returned: Math.floor(Math.random() * 10),
        totalDisposed: Math.floor(Math.random() * 80) + 20,
        totalPendingEnd: Math.floor(Math.random() * 150) + 30,
        createdAt: new Date().toISOString(),
      });

      // Create sample narcotics drives
      const narcoticsId = randomUUID();
      this.narcoticsDrives.set(narcoticsId, {
        id: narcoticsId,
        districtId: id,
        month: "November",
        year: 2025,
        casesRegistered: Math.floor(Math.random() * 30) + 5,
        personsArrested: Math.floor(Math.random() * 50) + 10,
        ganjaSeized: Math.random() * 100 + 10,
        brownSugarSeized: Math.random() * 5 + 0.5,
        vehiclesSeized: Math.floor(Math.random() * 15) + 2,
        ganjaPlantDestroyed: Math.floor(Math.random() * 500) + 100,
        bhangSeized: Math.random() * 20 + 2,
        opiumSeized: Math.random() * 3 + 0.2,
        coughSyrupSeized: Math.floor(Math.random() * 100) + 10,
        cashSeized: Math.random() * 100000 + 10000,
        createdAt: new Date().toISOString(),
      });

      // Create sample firearms drives
      const firearmsId = randomUUID();
      this.firearmsDrives.set(firearmsId, {
        id: firearmsId,
        districtId: id,
        month: "November",
        year: 2025,
        casesRegistered: Math.floor(Math.random() * 20) + 3,
        personsArrested: Math.floor(Math.random() * 25) + 5,
        gunsRiflesSeized: Math.floor(Math.random() * 10) + 1,
        pistolsSeized: Math.floor(Math.random() * 8) + 1,
        revolversSeized: Math.floor(Math.random() * 5),
        ak47Seized: Math.floor(Math.random() * 2),
        slrSeized: Math.floor(Math.random() * 2),
        othersSeized: Math.floor(Math.random() * 5),
        ammunition: Math.floor(Math.random() * 500) + 50,
        cartridges: Math.floor(Math.random() * 200) + 20,
        createdAt: new Date().toISOString(),
      });

      // Create sample sand mining drives
      const sandMiningId = randomUUID();
      this.sandMiningDrives.set(sandMiningId, {
        id: sandMiningId,
        districtId: id,
        month: "November",
        year: 2025,
        casesRegistered: Math.floor(Math.random() * 15) + 2,
        vehiclesSeized: Math.floor(Math.random() * 20) + 3,
        personsArrested: Math.floor(Math.random() * 30) + 5,
        noticesServed: Math.floor(Math.random() * 40) + 10,
        createdAt: new Date().toISOString(),
      });

      // Create sample missing persons drives
      const missingPersonsId = randomUUID();
      this.missingPersonsDrives.set(missingPersonsId, {
        id: missingPersonsId,
        districtId: id,
        month: "November",
        year: 2025,
        boysMissing: Math.floor(Math.random() * 10) + 2,
        boysTraced: Math.floor(Math.random() * 8) + 1,
        girlsMissing: Math.floor(Math.random() * 12) + 3,
        girlsTraced: Math.floor(Math.random() * 10) + 2,
        maleMissing: Math.floor(Math.random() * 8) + 1,
        maleTraced: Math.floor(Math.random() * 6) + 1,
        femaleMissing: Math.floor(Math.random() * 6) + 1,
        femaleTraced: Math.floor(Math.random() * 5) + 1,
        createdAt: new Date().toISOString(),
      });

      // Create sample pending cases drives
      const pendingCasesId = randomUUID();
      this.pendingCasesDrives.set(pendingCasesId, {
        id: pendingCasesId,
        districtId: id,
        month: "November",
        year: 2025,
        casesReported: Math.floor(Math.random() * 100) + 20,
        totalPendency: Math.floor(Math.random() * 200) + 50,
        percentagePendency: Math.random() * 30 + 10,
        targetClosed: Math.floor(Math.random() * 50) + 10,
        casesClosed: Math.floor(Math.random() * 40) + 8,
        createdAt: new Date().toISOString(),
      });

      // Create sample criminal drives
      const criminalId = randomUUID();
      this.criminalDrives.set(criminalId, {
        id: criminalId,
        districtId: id,
        month: "November",
        year: 2025,
        noticesServed129: Math.floor(Math.random() * 30) + 5,
        boundDown129: Math.floor(Math.random() * 25) + 4,
        noticesServed126: Math.floor(Math.random() * 20) + 3,
        boundDown126: Math.floor(Math.random() * 18) + 2,
        nsaBookings: Math.floor(Math.random() * 10) + 1,
        nbwExecuted: Math.floor(Math.random() * 15) + 3,
        forcibleCasesRegistered: Math.floor(Math.random() * 12) + 2,
        forcibleArrests: Math.floor(Math.random() * 10) + 2,
        createdAt: new Date().toISOString(),
      });

      // Create sample convictions
      const convictionId = randomUUID();
      this.convictions.set(convictionId, {
        id: convictionId,
        districtId: id,
        month: "November",
        year: 2025,
        ipcTrialCompleted: Math.floor(Math.random() * 50) + 10,
        ipcConvictions: Math.floor(Math.random() * 40) + 8,
        ipcAcquitted: Math.floor(Math.random() * 10) + 2,
        sllTrialCompleted: Math.floor(Math.random() * 30) + 5,
        sllConvictions: Math.floor(Math.random() * 25) + 4,
        sllAcquitted: Math.floor(Math.random() * 5) + 1,
        nonMvTrialCompleted: Math.floor(Math.random() * 20) + 3,
        nonMvConvictions: Math.floor(Math.random() * 18) + 2,
        nonMvAcquitted: Math.floor(Math.random() * 2),
        ddTrialCompleted: Math.floor(Math.random() * 100) + 20,
        ddConvictions: Math.floor(Math.random() * 90) + 18,
        ddAcquitted: Math.floor(Math.random() * 10) + 2,
        speedyTrialCount: Math.floor(Math.random() * 5) + 1,
        createdAt: new Date().toISOString(),
      });
    });
  }

  // Districts
  async getDistricts(): Promise<District[]> {
    return Array.from(this.districts.values());
  }

  async getDistrict(id: string): Promise<District | undefined> {
    return this.districts.get(id);
  }

  async createDistrict(insertDistrict: InsertDistrict): Promise<District> {
    const id = randomUUID();
    const district: District = { ...insertDistrict, id };
    this.districts.set(id, district);
    return district;
  }

  // NBW Drives
  async getNBWDrives(filters?: { districtId?: string; month?: string; year?: number }): Promise<NBWDrive[]> {
    let drives = Array.from(this.nbwDrives.values());
    if (filters?.districtId) {
      drives = drives.filter(d => d.districtId === filters.districtId);
    }
    if (filters?.month) {
      drives = drives.filter(d => d.month === filters.month);
    }
    if (filters?.year) {
      drives = drives.filter(d => d.year === filters.year);
    }
    return drives;
  }

  async createNBWDrive(insertDrive: InsertNBWDrive): Promise<NBWDrive> {
    const id = randomUUID();
    const drive: NBWDrive = {
      ...insertDrive,
      id,
      createdAt: new Date().toISOString(),
    };
    this.nbwDrives.set(id, drive);
    return drive;
  }

  // Firearms Drives
  async getFirearmsDrives(filters?: { districtId?: string; month?: string; year?: number }): Promise<FirearmsDrive[]> {
    let drives = Array.from(this.firearmsDrives.values());
    if (filters?.districtId) {
      drives = drives.filter(d => d.districtId === filters.districtId);
    }
    if (filters?.month) {
      drives = drives.filter(d => d.month === filters.month);
    }
    if (filters?.year) {
      drives = drives.filter(d => d.year === filters.year);
    }
    return drives;
  }

  async createFirearmsDrive(insertDrive: InsertFirearmsDrive): Promise<FirearmsDrive> {
    const id = randomUUID();
    const drive: FirearmsDrive = {
      ...insertDrive,
      id,
      createdAt: new Date().toISOString(),
    };
    this.firearmsDrives.set(id, drive);
    return drive;
  }

  // Sand Mining Drives
  async getSandMiningDrives(filters?: { districtId?: string; month?: string; year?: number }): Promise<SandMiningDrive[]> {
    let drives = Array.from(this.sandMiningDrives.values());
    if (filters?.districtId) {
      drives = drives.filter(d => d.districtId === filters.districtId);
    }
    return drives;
  }

  async createSandMiningDrive(insertDrive: InsertSandMiningDrive): Promise<SandMiningDrive> {
    const id = randomUUID();
    const drive: SandMiningDrive = {
      ...insertDrive,
      id,
      createdAt: new Date().toISOString(),
    };
    this.sandMiningDrives.set(id, drive);
    return drive;
  }

  // Missing Persons Drives
  async getMissingPersonsDrives(filters?: { districtId?: string; month?: string; year?: number }): Promise<MissingPersonsDrive[]> {
    let drives = Array.from(this.missingPersonsDrives.values());
    if (filters?.districtId) {
      drives = drives.filter(d => d.districtId === filters.districtId);
    }
    return drives;
  }

  async createMissingPersonsDrive(insertDrive: InsertMissingPersonsDrive): Promise<MissingPersonsDrive> {
    const id = randomUUID();
    const drive: MissingPersonsDrive = {
      ...insertDrive,
      id,
      createdAt: new Date().toISOString(),
    };
    this.missingPersonsDrives.set(id, drive);
    return drive;
  }

  // Narcotics Drives
  async getNarcoticsDrives(filters?: { districtId?: string; month?: string; year?: number }): Promise<NarcoticsDrive[]> {
    let drives = Array.from(this.narcoticsDrives.values());
    if (filters?.districtId) {
      drives = drives.filter(d => d.districtId === filters.districtId);
    }
    if (filters?.month) {
      drives = drives.filter(d => d.month === filters.month);
    }
    if (filters?.year) {
      drives = drives.filter(d => d.year === filters.year);
    }
    return drives;
  }

  async createNarcoticsDrive(insertDrive: InsertNarcoticsDrive): Promise<NarcoticsDrive> {
    const id = randomUUID();
    const drive: NarcoticsDrive = {
      ...insertDrive,
      id,
      createdAt: new Date().toISOString(),
    };
    this.narcoticsDrives.set(id, drive);
    return drive;
  }

  // Pending Cases Drives
  async getPendingCasesDrives(filters?: { districtId?: string; month?: string; year?: number }): Promise<PendingCasesDrive[]> {
    let drives = Array.from(this.pendingCasesDrives.values());
    if (filters?.districtId) {
      drives = drives.filter(d => d.districtId === filters.districtId);
    }
    if (filters?.month) {
      drives = drives.filter(d => d.month === filters.month);
    }
    if (filters?.year) {
      drives = drives.filter(d => d.year === filters.year);
    }
    return drives;
  }

  async createPendingCasesDrive(insertDrive: InsertPendingCasesDrive): Promise<PendingCasesDrive> {
    const id = randomUUID();
    const drive: PendingCasesDrive = {
      ...insertDrive,
      id,
      createdAt: new Date().toISOString(),
    };
    this.pendingCasesDrives.set(id, drive);
    return drive;
  }

  // Criminal Drives
  async getCriminalDrives(filters?: { districtId?: string; month?: string; year?: number }): Promise<CriminalDrive[]> {
    let drives = Array.from(this.criminalDrives.values());
    if (filters?.districtId) {
      drives = drives.filter(d => d.districtId === filters.districtId);
    }
    if (filters?.month) {
      drives = drives.filter(d => d.month === filters.month);
    }
    if (filters?.year) {
      drives = drives.filter(d => d.year === filters.year);
    }
    return drives;
  }

  async createCriminalDrive(insertDrive: InsertCriminalDrive): Promise<CriminalDrive> {
    const id = randomUUID();
    const drive: CriminalDrive = {
      ...insertDrive,
      id,
      createdAt: new Date().toISOString(),
    };
    this.criminalDrives.set(id, drive);
    return drive;
  }

  // Convictions
  async getConvictions(filters?: { districtId?: string; month?: string; year?: number }): Promise<Conviction[]> {
    let convictions = Array.from(this.convictions.values());
    if (filters?.districtId) {
      convictions = convictions.filter(c => c.districtId === filters.districtId);
    }
    if (filters?.month) {
      convictions = convictions.filter(c => c.month === filters.month);
    }
    if (filters?.year) {
      convictions = convictions.filter(c => c.year === filters.year);
    }
    return convictions;
  }

  async createConviction(insertConviction: InsertConviction): Promise<Conviction> {
    const id = randomUUID();
    const conviction: Conviction = {
      ...insertConviction,
      id,
      createdAt: new Date().toISOString(),
    };
    this.convictions.set(id, conviction);
    return conviction;
  }

  // Analytics
  async getDashboardSummary(): Promise<DashboardSummary> {
    const districts = await this.getDistricts();
    const convictions = await this.getConvictions();
    const performance = await this.getDistrictPerformance();

    const totalConvictions = convictions.reduce((sum, c) => 
      sum + c.ipcConvictions + c.sllConvictions + c.nonMvConvictions + c.ddConvictions, 0
    );

    return {
      totalDistricts: districts.length,
      activeDrives: 7,
      monthlyConvictions: totalConvictions,
      topPerformer: performance[0]?.districtName || "N/A",
      recentActivity: [],
    };
  }

  async getDistrictPerformance(): Promise<DistrictPerformance[]> {
    const districts = await this.getDistricts();
    const nbwDrives = await this.getNBWDrives();
    const narcoticsDrives = await this.getNarcoticsDrives();
    const convictions = await this.getConvictions();

    const performance: DistrictPerformance[] = districts.map(district => {
      const districtNBW = nbwDrives.filter(d => d.districtId === district.id);
      const districtNarcotics = narcoticsDrives.filter(d => d.districtId === district.id);
      const districtConvictions = convictions.filter(c => c.districtId === district.id);

      const totalExecuted = districtNBW.reduce((sum, d) => 
        sum + d.executedInGR + d.executedInST + d.executedInOther, 0
      );
      const totalPending = districtNBW.reduce((sum, d) => sum + d.totalPending, 0);
      const nbwExecutionRate = totalPending > 0 ? (totalExecuted / totalPending) * 100 : 0;

      const totalTrials = districtConvictions.reduce((sum, c) => 
        sum + c.ipcTrialCompleted + c.sllTrialCompleted, 0
      );
      const totalConvictionsCount = districtConvictions.reduce((sum, c) => 
        sum + c.ipcConvictions + c.sllConvictions, 0
      );
      const convictionRate = totalTrials > 0 ? (totalConvictionsCount / totalTrials) * 100 : 0;

      const narcoticsCases = districtNarcotics.reduce((sum, d) => sum + d.casesRegistered, 0);

      const totalScore = (nbwExecutionRate * 0.3) + (convictionRate * 0.4) + (narcoticsCases * 0.3);

      return {
        districtId: district.id,
        districtName: district.name,
        totalScore,
        nbwExecutionRate,
        convictionRate,
        narcoticsCases,
        firearmsSeized: 0,
        missingPersonsTracedRate: 0,
        rank: 0,
        trend: Math.random() > 0.5 ? 'up' : Math.random() > 0.5 ? 'down' : 'stable',
      };
    });

    // Sort by total score and assign ranks
    performance.sort((a, b) => b.totalScore - a.totalScore);
    performance.forEach((p, index) => {
      p.rank = index + 1;
    });

    return performance;
  }

  async getDriveStatistics(driveType: string): Promise<DriveStatistics> {
    let totalCases = 0;
    let totalArrests = 0;
    let totalSeizures = 0;
    let topDistrict = "N/A";
    let drives: any[] = [];
    let districtStats = new Map<string, { cases: number; arrests: number; seizures: number }>();

    switch (driveType) {
      case "nbw": {
        drives = await this.getNBWDrives();
        drives.forEach(d => {
          const stats = districtStats.get(d.districtId) || { cases: 0, arrests: 0, seizures: 0 };
          stats.cases += d.totalPending;
          stats.arrests += d.executedInGR + d.executedInST + d.executedInOther;
          stats.seizures += d.totalDisposed;
          districtStats.set(d.districtId, stats);
          totalCases += d.totalPending;
          totalArrests += d.executedInGR + d.executedInST + d.executedInOther;
          totalSeizures += d.totalDisposed;
        });
        break;
      }
      case "firearms": {
        drives = await this.getFirearmsDrives();
        drives.forEach(d => {
          const stats = districtStats.get(d.districtId) || { cases: 0, arrests: 0, seizures: 0 };
          stats.cases += d.casesRegistered;
          stats.arrests += d.personsArrested;
          stats.seizures += d.gunsRiflesSeized + d.pistolsSeized + d.revolversSeized;
          districtStats.set(d.districtId, stats);
          totalCases += d.casesRegistered;
          totalArrests += d.personsArrested;
          totalSeizures += d.gunsRiflesSeized + d.pistolsSeized + d.revolversSeized;
        });
        break;
      }
      case "narcotics": {
        drives = await this.getNarcoticsDrives();
        drives.forEach(d => {
          const stats = districtStats.get(d.districtId) || { cases: 0, arrests: 0, seizures: 0 };
          stats.cases += d.casesRegistered;
          stats.arrests += d.personsArrested;
          stats.seizures += d.vehiclesSeized;
          districtStats.set(d.districtId, stats);
          totalCases += d.casesRegistered;
          totalArrests += d.personsArrested;
          totalSeizures += d.vehiclesSeized;
        });
        break;
      }
      case "sand-mining": {
        drives = await this.getSandMiningDrives();
        drives.forEach(d => {
          const stats = districtStats.get(d.districtId) || { cases: 0, arrests: 0, seizures: 0 };
          stats.cases += d.casesRegistered;
          stats.arrests += d.personsArrested;
          stats.seizures += d.vehiclesSeized;
          districtStats.set(d.districtId, stats);
          totalCases += d.casesRegistered;
          totalArrests += d.personsArrested;
          totalSeizures += d.vehiclesSeized;
        });
        break;
      }
      case "missing-persons": {
        drives = await this.getMissingPersonsDrives();
        drives.forEach(d => {
          const stats = districtStats.get(d.districtId) || { cases: 0, arrests: 0, seizures: 0 };
          const missing = d.boysMissing + d.girlsMissing + d.maleMissing + d.femaleMissing;
          const traced = d.boysTraced + d.girlsTraced + d.maleTraced + d.femaleTraced;
          stats.cases += missing;
          stats.arrests += traced;
          districtStats.set(d.districtId, stats);
          totalCases += missing;
          totalArrests += traced;
        });
        break;
      }
      case "pending-cases": {
        drives = await this.getPendingCasesDrives();
        drives.forEach(d => {
          const stats = districtStats.get(d.districtId) || { cases: 0, arrests: 0, seizures: 0 };
          stats.cases += d.casesReported;
          stats.arrests += d.casesClosed;
          stats.seizures += d.totalPendency;
          districtStats.set(d.districtId, stats);
          totalCases += d.casesReported;
          totalArrests += d.casesClosed;
          totalSeizures += d.totalPendency;
        });
        break;
      }
      case "criminals": {
        drives = await this.getCriminalDrives();
        drives.forEach(d => {
          const stats = districtStats.get(d.districtId) || { cases: 0, arrests: 0, seizures: 0 };
          stats.cases += d.noticesServed129 + d.noticesServed126;
          stats.arrests += d.forcibleArrests + d.nbwExecuted;
          stats.seizures += d.nsaBookings;
          districtStats.set(d.districtId, stats);
          totalCases += d.noticesServed129 + d.noticesServed126;
          totalArrests += d.forcibleArrests + d.nbwExecuted;
          totalSeizures += d.nsaBookings;
        });
        break;
      }
      default:
        break;
    }

    // Find top district by total arrests
    if (districtStats.size > 0) {
      let maxArrests = 0;
      let topDistrictId = "";
      districtStats.forEach((stats, districtId) => {
        if (stats.arrests > maxArrests) {
          maxArrests = stats.arrests;
          topDistrictId = districtId;
        }
      });
      const district = this.districts.get(topDistrictId);
      topDistrict = district?.name || "N/A";
    }

    // Generate monthly trend (simplified - using current month data)
    const monthlyTrend = [
      { month: "Oct", cases: Math.floor(totalCases * 0.8), arrests: Math.floor(totalArrests * 0.75) },
      { month: "Nov", cases: totalCases, arrests: totalArrests },
    ];

    return {
      driveType,
      totalCases,
      totalArrests,
      totalSeizures,
      topDistrict,
      monthlyTrend,
      districtStats: Array.from(districtStats.entries()).map(([districtId, stats]) => ({
        districtId,
        districtName: this.districts.get(districtId)?.name || "Unknown",
        cases: stats.cases,
        arrests: stats.arrests,
        seizures: stats.seizures,
        successRate: stats.cases > 0 ? (stats.arrests / stats.cases) * 100 : 0,
      })),
    };
  }
}

export const storage = new MemStorage();
