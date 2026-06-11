import { Sequelize, DataTypes } from "sequelize";
import sequelize from "../database/db.js";
import User from './user.model.js';

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.user = User(sequelize, DataTypes);

export default db;