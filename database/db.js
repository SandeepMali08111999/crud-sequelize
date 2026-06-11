import { Sequelize } from "sequelize";

const sequelize=new Sequelize('sequilize-testing','root','123456',{
    host:'localhost',
    dialect:"mysql",
    logging:false
})

export default sequelize;