import { sequelize } from "../config/database";
import { User } from "./User";
import { Commande } from "./Commande";

User.hasMany(Commande, { foreignKey: 'userId', as: 'commandes' });
Commande.belongsTo(User, { foreignKey: 'userId', as: 'user' });

export { sequelize, User, Commande };

