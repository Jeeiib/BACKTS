import { Sequelize } from 'sequelize';

const sequelize = new Sequelize({
  host: 'localhost',
  port: 5432,
  database: 'backts',
  username: 'jayb',
  password: '',
  dialect: 'postgres',
  
  
});

export { sequelize };
