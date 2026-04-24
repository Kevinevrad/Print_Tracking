import db from "../../config/config";

const Project = {
  /*
 ?POST REQUEST
 *CREATING HANDLE FUNCTION
 *THAT MANAGE THE CREATION OF A NEW PROJECT
 */
  create: async (req, res) => {
    const { name, description } = req.body;
    if (!name || !description) {
      return res
        .status(400)
        .json({ error: "❌ Remplissez tous les champs requis" });
    }

    try {
      const stmt = db.prepare(
        `INSERT INTO projects (name, description) VALUES (?, ?)`,
      );
      const result = stmt.run(name, description);
      res.status(200).json({ id: result.lastInsertRowid });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  /*
 ?PATCH REQUEST
 *CREATING HANDLE FUNCTION
 *THAT MANAGE THE UPDATING OF AN EXISTING PROJECT
 */
  update: async (req, res) => {
    const { id } = req.params;
    const { name, description } = req.body;
    try {
      const stmt = db.prepare(
        `UPDATE projects SET name = ?, description = ? WHERE id = ?`,
      );
      const result = stmt.run(name, description, id);
      res.status(200).json({ id: result.lastInsertRowid });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  /*
 ?DELETE REQUEST
 *CREATING HANDLE FUNCTION
 *THAT MANAGE THE DELETING OF AN EXISTING PROJECT
 */

  delete: async (req, res) => {
    const { id } = req.params;
    try {
      const stmt = db.prepare(`DELETE FROM projects WHERE id = ?`);
      const result = stmt.run(id);
      res.status(200).json({ message: "Element deleted", id });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  /*
 ?GET REQUEST
 *CREATING HANDLE FUNCTION
 *THAT MANAGE TO TAKE A SINGLE PROJECT FROM DB
 */

  getAll: async (req, res) => {
    try {
      const stmt = db.prepare(`SELECT * FROM projects`);
      const projects = stmt.all();
      res.status(200).json(projects);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  getById: async (req, res) => {
    const { id } = req.params;
    try {
      const stmt = db.prepare(`SELECT * FROM projects WHERE id = ?`);
      const project = stmt.get(id);
      if (!project) {
        return res.status(404).json({ error: "❌ Auncun projet trouvé!" });
      }
      res.status(200).json(project);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
};

export default Project;
