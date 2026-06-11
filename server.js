import express from 'express'
const app=express();
import sequelize from './database/db.js';
import UserRoute from './router/router.js';

app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.use('/api/auth',UserRoute);


const port=3000;
(async()=>{

await sequelize.authenticate().then(()=>{
    console.log('connection has been created successfully')
}).catch((err)=>{
    console.log('unable to connect database',err)
})

await sequelize.sync({alter:false}).then(()=>{
  console.log('database and table created suceesfully')
}).catch((err)=>{
    console.log('unable to create table or database',err)
})
 app.listen(port,()=>{
    console.log(`server listening on port ${port}`)
 })
})()