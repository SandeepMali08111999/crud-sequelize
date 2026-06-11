 import db from '../models/index.js';

export const createUser=async(req,res)=>{
    try {
        const{userName,email,password,post}=req.body
       const User= await db.user.create({userName,email,password,post})
        return res.json({
        User,
      });

    } catch (error) {
        res.status(500).json({success:false,msg:'something went wrong',error})
    }
}

export const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const User = await db.user.findByPk(id);

    return res.json({ User });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: 'something went wrong',
      error
    });
  }
};

export const updateUser = async (req, res) => {
  try {
   const { userName, email, password } = req.body;
    const {id}=req.params;
    const User = await db.user.findByPk(id);
     if (!User) {
      return res.status(404).json({
        success: false,
        msg: 'User not found'
      });
    }
    User.email= email ? email : User.email
    User.userName=userName ? userName : User.userName
    User.password= password ? password : User.password

       await User.save();
    return res.json({ User });

  } catch (error) {
    res.status(500).json({
      success: false,
      msg: 'something went wrong',
      error
    });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { email } = req.body;
    const User = await db.user.destroy({where:{
        email
    }});

    return res.json({ User });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: 'something went wrong',
      error
    });
  }
};
