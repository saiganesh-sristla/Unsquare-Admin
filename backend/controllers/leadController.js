import Lead from "../models/leadModel.js";

// @desc Create new lead
// @route POST /api/leads
export const createLead = async (req, res) => {
  try {
    const { name, email, phone, projectType, message } = req.body;

    if (!name || !email || !projectType) {
      return res.status(400).json({ error: "Please fill in all required fields" });
    }

    const lead = await Lead.create({ name, email, phone, projectType, message });

    res.status(201).json({ message: "Lead saved successfully", lead });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

// @desc Get all leads
// @route GET /api/leads
export const getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};
