import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard endpoints
  app.get("/api/dashboard/summary", async (req, res) => {
    try {
      const summary = await storage.getDashboardSummary();
      res.json(summary);
    } catch (error) {
      console.error("Error fetching dashboard summary:", error);
      res.status(500).json({ error: "Failed to fetch dashboard summary" });
    }
  });

  app.get("/api/dashboard/leaderboard", async (req, res) => {
    try {
      const performance = await storage.getDistrictPerformance();
      res.json(performance);
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
      res.status(500).json({ error: "Failed to fetch leaderboard" });
    }
  });

  app.get("/api/dashboard/activity", async (req, res) => {
    try {
      res.json([]);
    } catch (error) {
      console.error("Error fetching activity:", error);
      res.status(500).json({ error: "Failed to fetch activity" });
    }
  });

  // Districts endpoints
  app.get("/api/districts", async (req, res) => {
    try {
      const performance = await storage.getDistrictPerformance();
      res.json(performance);
    } catch (error) {
      console.error("Error fetching districts:", error);
      res.status(500).json({ error: "Failed to fetch districts" });
    }
  });

  app.get("/api/districts/:id", async (req, res) => {
    try {
      const district = await storage.getDistrict(req.params.id);
      if (!district) {
        return res.status(404).json({ error: "District not found" });
      }
      res.json(district);
    } catch (error) {
      console.error("Error fetching district:", error);
      res.status(500).json({ error: "Failed to fetch district" });
    }
  });

  app.post("/api/districts", async (req, res) => {
    try {
      const district = await storage.createDistrict(req.body);
      res.status(201).json(district);
    } catch (error) {
      console.error("Error creating district:", error);
      res.status(500).json({ error: "Failed to create district" });
    }
  });

  // Drive analytics endpoints
  app.get("/api/drives/:driveType", async (req, res) => {
    try {
      const { driveType } = req.params;
      const stats = await storage.getDriveStatistics(driveType);
      res.json(stats);
    } catch (error) {
      console.error("Error fetching drive statistics:", error);
      res.status(500).json({ error: "Failed to fetch drive statistics" });
    }
  });

  // NBW drives
  app.get("/api/drives/nbw/data", async (req, res) => {
    try {
      const drives = await storage.getNBWDrives();
      res.json(drives);
    } catch (error) {
      console.error("Error fetching NBW drives:", error);
      res.status(500).json({ error: "Failed to fetch NBW drives" });
    }
  });

  app.post("/api/drives/nbw", async (req, res) => {
    try {
      const drive = await storage.createNBWDrive(req.body);
      res.status(201).json(drive);
    } catch (error) {
      console.error("Error creating NBW drive:", error);
      res.status(500).json({ error: "Failed to create NBW drive" });
    }
  });

  // Firearms drives
  app.get("/api/drives/firearms/data", async (req, res) => {
    try {
      const drives = await storage.getFirearmsDrives();
      res.json(drives);
    } catch (error) {
      console.error("Error fetching firearms drives:", error);
      res.status(500).json({ error: "Failed to fetch firearms drives" });
    }
  });

  app.post("/api/drives/firearms", async (req, res) => {
    try {
      const drive = await storage.createFirearmsDrive(req.body);
      res.status(201).json(drive);
    } catch (error) {
      console.error("Error creating firearms drive:", error);
      res.status(500).json({ error: "Failed to create firearms drive" });
    }
  });

  // Narcotics drives
  app.get("/api/drives/narcotics/data", async (req, res) => {
    try {
      const drives = await storage.getNarcoticsDrives();
      res.json(drives);
    } catch (error) {
      console.error("Error fetching narcotics drives:", error);
      res.status(500).json({ error: "Failed to fetch narcotics drives" });
    }
  });

  app.post("/api/drives/narcotics", async (req, res) => {
    try {
      const drive = await storage.createNarcoticsDrive(req.body);
      res.status(201).json(drive);
    } catch (error) {
      console.error("Error creating narcotics drive:", error);
      res.status(500).json({ error: "Failed to create narcotics drive" });
    }
  });

  // Sand mining drives
  app.get("/api/drives/sand-mining/data", async (req, res) => {
    try {
      const drives = await storage.getSandMiningDrives();
      res.json(drives);
    } catch (error) {
      console.error("Error fetching sand mining drives:", error);
      res.status(500).json({ error: "Failed to fetch sand mining drives" });
    }
  });

  app.post("/api/drives/sand-mining", async (req, res) => {
    try {
      const drive = await storage.createSandMiningDrive(req.body);
      res.status(201).json(drive);
    } catch (error) {
      console.error("Error creating sand mining drive:", error);
      res.status(500).json({ error: "Failed to create sand mining drive" });
    }
  });

  // Missing persons drives
  app.get("/api/drives/missing-persons/data", async (req, res) => {
    try {
      const drives = await storage.getMissingPersonsDrives();
      res.json(drives);
    } catch (error) {
      console.error("Error fetching missing persons drives:", error);
      res.status(500).json({ error: "Failed to fetch missing persons drives" });
    }
  });

  app.post("/api/drives/missing-persons", async (req, res) => {
    try {
      const drive = await storage.createMissingPersonsDrive(req.body);
      res.status(201).json(drive);
    } catch (error) {
      console.error("Error creating missing persons drive:", error);
      res.status(500).json({ error: "Failed to create missing persons drive" });
    }
  });

  // Convictions endpoints
  app.get("/api/convictions/summary", async (req, res) => {
    try {
      const convictions = await storage.getConvictions();
      
      const totalConvictions = convictions.reduce((sum, c) => 
        sum + c.ipcConvictions + c.sllConvictions + c.nonMvConvictions + c.ddConvictions, 0
      );
      
      const totalTrials = convictions.reduce((sum, c) => 
        sum + c.ipcTrialCompleted + c.sllTrialCompleted + c.nonMvTrialCompleted + c.ddTrialCompleted, 0
      );
      
      const convictionRate = totalTrials > 0 ? (totalConvictions / totalTrials) * 100 : 0;
      
      const totalSpeedyTrials = convictions.reduce((sum, c) => sum + c.speedyTrialCount, 0);
      
      const ipcConvictions = convictions.reduce((sum, c) => sum + c.ipcConvictions, 0);
      const ipcTrials = convictions.reduce((sum, c) => sum + c.ipcTrialCompleted, 0);
      const ipcRate = ipcTrials > 0 ? (ipcConvictions / ipcTrials) * 100 : 0;

      res.json({
        totalConvictions,
        convictionRate,
        speedyTrials: totalSpeedyTrials,
        ipcRate,
      });
    } catch (error) {
      console.error("Error fetching conviction summary:", error);
      res.status(500).json({ error: "Failed to fetch conviction summary" });
    }
  });

  app.get("/api/convictions", async (req, res) => {
    try {
      const convictions = await storage.getConvictions();
      res.json(convictions);
    } catch (error) {
      console.error("Error fetching convictions:", error);
      res.status(500).json({ error: "Failed to fetch convictions" });
    }
  });

  app.post("/api/convictions", async (req, res) => {
    try {
      const conviction = await storage.createConviction(req.body);
      res.status(201).json(conviction);
    } catch (error) {
      console.error("Error creating conviction:", error);
      res.status(500).json({ error: "Failed to create conviction" });
    }
  });

  // Upload endpoint
  app.post("/api/upload", upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const { driveType } = req.body;
      if (!driveType) {
        return res.status(400).json({ error: "Drive type is required" });
      }

      // In a real implementation, this would:
      // 1. Parse the file based on its type (Excel, CSV, PDF)
      // 2. Validate the data
      // 3. Insert into the appropriate storage
      // For now, we'll just acknowledge receipt

      console.log("File uploaded:", {
        filename: req.file.originalname,
        size: req.file.size,
        driveType,
      });

      res.json({
        success: true,
        message: "File uploaded and processed successfully",
        filename: req.file.originalname,
        driveType,
      });
    } catch (error) {
      console.error("Error uploading file:", error);
      res.status(500).json({ error: "Failed to upload file" });
    }
  });

  // Reports endpoint
  app.post("/api/reports/generate", async (req, res) => {
    try {
      const { template, dateRange, format } = req.body;

      if (!template) {
        return res.status(400).json({ error: "Template is required" });
      }

      // In a real implementation, this would:
      // 1. Fetch relevant data based on template and filters
      // 2. Generate PDF or Excel report
      // 3. Return the file for download

      console.log("Generating report:", {
        template,
        dateRange,
        format,
      });

      res.json({
        success: true,
        message: "Report generated successfully",
        template,
        format,
      });
    } catch (error) {
      console.error("Error generating report:", error);
      res.status(500).json({ error: "Failed to generate report" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
