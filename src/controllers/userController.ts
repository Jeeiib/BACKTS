import { Request, Response } from "express";
import { User } from "../models/User";

export async function createUser(req: Request, res: Response): Promise<void> {
  try {
    const { username, email, password } = req.body;

    const user = await User.create({ username, email, password });

    res.status(201).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la création de l'utilisateur" });
  }
}

export async function updateUser(req: Request, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id as string, 10);
    const { username, email, password } = req.body;

    if (isNaN(id)) {
      res.status(400).json({ message: "ID invalide" });
      return;
    }

    // Sequelize: update() retourne [nombre de lignes affectées]
    const [affectedRows] = await User.update(
      { username, email, password },
      { where: { id } }
    );

    if (affectedRows === 0) {
      res.status(404).json({ message: "Utilisateur non trouvé" });
      return;
    }

    // Récupérer l'utilisateur mis à jour
    const user = await User.findByPk(id);
    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour de l'utilisateur" });
  }
}

export async function deleteUser(req: Request, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id as string, 10);

    if (isNaN(id)) {
      res.status(400).json({ message: "ID invalide" });
      return;
    }

    // Sequelize: destroy() retourne le nombre de lignes supprimées
    const deletedRows = await User.destroy({ where: { id } });

    if (deletedRows === 0) {
      res.status(404).json({ message: "Utilisateur non trouvé" });
      return;
    }

    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la suppression de l'utilisateur" });
  }
}

export async function getUserById(req: Request, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id as string, 10);

    if (isNaN(id)) {
      res.status(400).json({ message: "ID invalide" });
      return;
    }

    // Sequelize: findByPk = find by Primary Key
    const user = await User.findByPk(id);

    if (!user) {
      res.status(404).json({ message: "Utilisateur non trouvé" });
      return;
    }

    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération de l'utilisateur" });
  }
}

export async function getUsers(_req: Request, res: Response): Promise<void> {
  try {
    // Sequelize: findAll() au lieu de find()
    const users = await User.findAll();

    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des utilisateurs" });
  }
}
