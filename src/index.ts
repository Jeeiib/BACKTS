import express from 'express';
import { sequelize } from './models';
import userRouter from './routes/userRoutes';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/users', userRouter);

// route de test
app.get('/', (_req, res) => {
  res.json({ message: 'API is running' });
});

// fonction async de démarrage serveur avec bdd
async function start(): Promise<void> {

  // check connexion bdd
  await sequelize.authenticate();
  console.log('Database connected');

  // sync des modèles (crée les tables si elles n'existent pas)
  await sequelize.sync();
  console.log('Tables synchronized');

  // démarrage du server
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// lancement du serveur
start();
