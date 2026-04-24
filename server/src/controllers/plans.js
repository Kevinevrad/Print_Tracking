import db from "../../config/config.js";

// * GET THE PLAN DOCUMENT

const Plan = {
  // TODO: POST REQUEST HANDLER FUNCTION
  // * THIS FUNCTION WILL BE USED FOR CREATING A NEW PLAN DOCUMENT
  addPlan: async (req, res) => {
    const { idProject } = req.params;
    // prettier-ignore
    const { name, description, format, nbre_pages, nbre_copies} = req.body;
    if (!name || !format) {
      return res
        .status(400)
        .json({ error: "❌ Remplissez tous les champs requis" });
    }

    try {
      const stmt = db.prepare(
        `INSERT INTO plans (name, description, format, nbre_pages, nbre_copies, project_id) VALUES (?, ?, ?, ?, ?, ?)`,
      );
      // prettier-ignore
      const result = stmt.run( name, description, format, nbre_pages, nbre_copies, idProject);
      res.status(200).json({ id: result.lastInsertRowid });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  getById: async (req, res) => {
    const { id } = req.params;
    try {
      const stmt = db.prepare(`SELECT * FROM plans WHERE id = ?`);
      const plan = stmt.get(id);
      if (!plan) {
        return res.status(404).json({ error: "❌ Auncun plan trouvé!" });
      }
      res.status(200).json(plan);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  getAllPlans: async (req, res) => {
    try {
      const stmt = db.prepare(`SELECT * FROM plans`);
      const plans = stmt.all();
      res.status(200).json(plans);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  updatingPlan: async (req, res) => {
    const { id } = req.params;
    const { name, description, format, nbre_pages, nbre_copies } = req.body;
    try {
      const stmt = db.prepare(
        `UPDATE plans SET name = ?, description = ?, format = ?, nbre_pages = ?, nbre_copies = ? WHERE id = ?`,
      );
      const result = stmt.run(
        name,
        description,
        format,
        nbre_pages,
        nbre_copies,
        id,
      );
      if (result.changes === 0) {
        return res.status(404).json({ error: "❌ Plan introuvable!" });
      }
      res.status(200).json({ message: "✅ Plan updated successfully" });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  deletingPlan: async (req, res) => {
    const { id } = req.params;
    try {
      const stmt = db.prepare(`DELETE FROM plans WHERE id = ?`);
      const result = stmt.run(id);
      if (result.changes === 0) {
        return res.status(404).json({ error: "❌ Plan introuvable!" });
      }
      res.status(200).json({ message: "✅ Plan supprimé avec succès" });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
};

export default Plan;
