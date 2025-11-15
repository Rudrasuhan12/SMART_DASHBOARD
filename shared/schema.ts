import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, date, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Districts table
export const districts = pgTable("districts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  description: text("description"),
});

export const insertDistrictSchema = createInsertSchema(districts).omit({ id: true });
export type InsertDistrict = z.infer<typeof insertDistrictSchema>;
export type District = typeof districts.$inferSelect;

// NBW (Non-Bailable Warrant) Drive Data
export const nbwDrives = pgTable("nbw_drives", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  districtId: varchar("district_id").notNull(),
  month: text("month").notNull(),
  year: integer("year").notNull(),
  totalPending: integer("total_pending").notNull().default(0),
  nbwReceived: integer("nbw_received").notNull().default(0),
  executedInGR: integer("executed_in_gr").notNull().default(0),
  executedInST: integer("executed_in_st").notNull().default(0),
  executedInOther: integer("executed_in_other").notNull().default(0),
  recalled: integer("recalled").notNull().default(0),
  returned: integer("returned").notNull().default(0),
  totalDisposed: integer("total_disposed").notNull().default(0),
  totalPendingEnd: integer("total_pending_end").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const insertNBWDriveSchema = createInsertSchema(nbwDrives).omit({ id: true, createdAt: true });
export type InsertNBWDrive = z.infer<typeof insertNBWDriveSchema>;
export type NBWDrive = typeof nbwDrives.$inferSelect;

// Illegal Firearms Drive Data
export const firearmsDrives = pgTable("firearms_drives", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  districtId: varchar("district_id").notNull(),
  month: text("month").notNull(),
  year: integer("year").notNull(),
  casesRegistered: integer("cases_registered").notNull().default(0),
  personsArrested: integer("persons_arrested").notNull().default(0),
  gunsRiflesSeized: integer("guns_rifles_seized").notNull().default(0),
  pistolsSeized: integer("pistols_seized").notNull().default(0),
  revolversSeized: integer("revolvers_seized").notNull().default(0),
  ak47Seized: integer("ak47_seized").notNull().default(0),
  slrSeized: integer("slr_seized").notNull().default(0),
  othersSeized: integer("others_seized").notNull().default(0),
  ammunition: integer("ammunition").notNull().default(0),
  cartridges: integer("cartridges").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const insertFirearmsDriveSchema = createInsertSchema(firearmsDrives).omit({ id: true, createdAt: true });
export type InsertFirearmsDrive = z.infer<typeof insertFirearmsDriveSchema>;
export type FirearmsDrive = typeof firearmsDrives.$inferSelect;

// Sand Mining Drive Data
export const sandMiningDrives = pgTable("sand_mining_drives", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  districtId: varchar("district_id").notNull(),
  month: text("month").notNull(),
  year: integer("year").notNull(),
  casesRegistered: integer("cases_registered").notNull().default(0),
  vehiclesSeized: integer("vehicles_seized").notNull().default(0),
  personsArrested: integer("persons_arrested").notNull().default(0),
  noticesServed: integer("notices_served").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const insertSandMiningDriveSchema = createInsertSchema(sandMiningDrives).omit({ id: true, createdAt: true });
export type InsertSandMiningDrive = z.infer<typeof insertSandMiningDriveSchema>;
export type SandMiningDrive = typeof sandMiningDrives.$inferSelect;

// Missing Persons Drive Data
export const missingPersonsDrives = pgTable("missing_persons_drives", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  districtId: varchar("district_id").notNull(),
  month: text("month").notNull(),
  year: integer("year").notNull(),
  boysMissing: integer("boys_missing").notNull().default(0),
  boysTraced: integer("boys_traced").notNull().default(0),
  girlsMissing: integer("girls_missing").notNull().default(0),
  girlsTraced: integer("girls_traced").notNull().default(0),
  maleMissing: integer("male_missing").notNull().default(0),
  maleTraced: integer("male_traced").notNull().default(0),
  femaleMissing: integer("female_missing").notNull().default(0),
  femaleTraced: integer("female_traced").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const insertMissingPersonsDriveSchema = createInsertSchema(missingPersonsDrives).omit({ id: true, createdAt: true });
export type InsertMissingPersonsDrive = z.infer<typeof insertMissingPersonsDriveSchema>;
export type MissingPersonsDrive = typeof missingPersonsDrives.$inferSelect;

// Narcotics Drug Enforcement Drive Data
export const narcoticsDrives = pgTable("narcotics_drives", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  districtId: varchar("district_id").notNull(),
  month: text("month").notNull(),
  year: integer("year").notNull(),
  casesRegistered: integer("cases_registered").notNull().default(0),
  personsArrested: integer("persons_arrested").notNull().default(0),
  ganjaSeized: real("ganja_seized").notNull().default(0),
  brownSugarSeized: real("brown_sugar_seized").notNull().default(0),
  vehiclesSeized: integer("vehicles_seized").notNull().default(0),
  ganjaPlantDestroyed: integer("ganja_plant_destroyed").notNull().default(0),
  bhangSeized: real("bhang_seized").notNull().default(0),
  opiumSeized: real("opium_seized").notNull().default(0),
  coughSyrupSeized: integer("cough_syrup_seized").notNull().default(0),
  cashSeized: real("cash_seized").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const insertNarcoticsDriveSchema = createInsertSchema(narcoticsDrives).omit({ id: true, createdAt: true });
export type InsertNarcoticsDrive = z.infer<typeof insertNarcoticsDriveSchema>;
export type NarcoticsDrive = typeof narcoticsDrives.$inferSelect;

// Convictions Data
export const convictions = pgTable("convictions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  districtId: varchar("district_id").notNull(),
  month: text("month").notNull(),
  year: integer("year").notNull(),
  
  // IPC/BNS Cases
  ipcTrialCompleted: integer("ipc_trial_completed").notNull().default(0),
  ipcConvictions: integer("ipc_convictions").notNull().default(0),
  ipcAcquitted: integer("ipc_acquitted").notNull().default(0),
  
  // SLL Cases
  sllTrialCompleted: integer("sll_trial_completed").notNull().default(0),
  sllConvictions: integer("sll_convictions").notNull().default(0),
  sllAcquitted: integer("sll_acquitted").notNull().default(0),
  
  // Non-MV Cases
  nonMvTrialCompleted: integer("non_mv_trial_completed").notNull().default(0),
  nonMvConvictions: integer("non_mv_convictions").notNull().default(0),
  nonMvAcquitted: integer("non_mv_acquitted").notNull().default(0),
  
  // Drunken Driving Cases
  ddTrialCompleted: integer("dd_trial_completed").notNull().default(0),
  ddConvictions: integer("dd_convictions").notNull().default(0),
  ddAcquitted: integer("dd_acquitted").notNull().default(0),
  
  // Speedy Trial
  speedyTrialCount: integer("speedy_trial_count").notNull().default(0),
  
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const insertConvictionSchema = createInsertSchema(convictions).omit({ id: true, createdAt: true });
export type InsertConviction = z.infer<typeof insertConvictionSchema>;
export type Conviction = typeof convictions.$inferSelect;

// Dashboard Statistics (aggregated data)
export type DistrictPerformance = {
  districtId: string;
  districtName: string;
  totalScore: number;
  nbwExecutionRate: number;
  convictionRate: number;
  narcoticsCases: number;
  firearmsSeized: number;
  missingPersonsTracedRate: number;
  rank: number;
  trend: 'up' | 'down' | 'stable';
};

export type DriveStatistics = {
  driveType: string;
  totalCases: number;
  totalArrests: number;
  totalSeizures: number;
  topDistrict: string;
  monthlyTrend: Array<{
    month: string;
    cases: number;
    arrests: number;
  }>;
  districtStats?: Array<{
    districtId: string;
    districtName: string;
    cases: number;
    arrests: number;
    seizures: number;
    successRate: number;
  }>;
};

// Pending Cases Drive Data
export const pendingCasesDrives = pgTable("pending_cases_drives", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  districtId: varchar("district_id").notNull(),
  month: text("month").notNull(),
  year: integer("year").notNull(),
  casesReported: integer("cases_reported").notNull().default(0),
  totalPendency: integer("total_pendency").notNull().default(0),
  percentagePendency: real("percentage_pendency").notNull().default(0),
  targetClosed: integer("target_closed").notNull().default(0),
  casesClosed: integer("cases_closed").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const insertPendingCasesDriveSchema = createInsertSchema(pendingCasesDrives).omit({ id: true, createdAt: true });
export type InsertPendingCasesDrive = z.infer<typeof insertPendingCasesDriveSchema>;
export type PendingCasesDrive = typeof pendingCasesDrives.$inferSelect;

// Anti-Social/Criminal Drive Data
export const criminalDrives = pgTable("criminal_drives", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  districtId: varchar("district_id").notNull(),
  month: text("month").notNull(),
  year: integer("year").notNull(),
  noticesServed129: integer("notices_served_129").notNull().default(0),
  boundDown129: integer("bound_down_129").notNull().default(0),
  noticesServed126: integer("notices_served_126").notNull().default(0),
  boundDown126: integer("bound_down_126").notNull().default(0),
  nsaBookings: integer("nsa_bookings").notNull().default(0),
  nbwExecuted: integer("nbw_executed").notNull().default(0),
  forcibleCasesRegistered: integer("forcible_cases_registered").notNull().default(0),
  forcibleArrests: integer("forcible_arrests").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const insertCriminalDriveSchema = createInsertSchema(criminalDrives).omit({ id: true, createdAt: true });
export type InsertCriminalDrive = z.infer<typeof insertCriminalDriveSchema>;
export type CriminalDrive = typeof criminalDrives.$inferSelect;

export type DashboardSummary = {
  totalDistricts: number;
  activeDrives: number;
  monthlyConvictions: number;
  topPerformer: string;
  recentActivity: Array<{
    id: string;
    districtName: string;
    driveType: string;
    description: string;
    timestamp: string;
  }>;
};
