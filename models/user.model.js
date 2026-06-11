export default (sequelize,DataTypes)=>{
  const User= sequelize.define('User',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    userName:{
        type:DataTypes.STRING,
        allowNull:false
    },
     email:{
        type:DataTypes.STRING,
        allowNull:false
    },
     password:{
        type:DataTypes.STRING,
        allowNull:false
    },
    post:{
       type:DataTypes.STRING,
        allowNull:false 
    }

  })
  return User
}


