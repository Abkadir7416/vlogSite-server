import prisma from "../DB/db.config.js";
export const createUser = async(req , res) => {
    console.log('user create function is called;; ')
    console.log('req body;; ', req.body);
    const {name, password, email} = req.body;

    const findUser = await prisma.user.findUnique({
        where:{
            email: email
        }
    })
    console.log('find user ;;; ', findUser);

    // if(findUser){
    //     return res.json({status:400, message: "Email Already Taken, Please use another email!"})
    // }

    // if(findUser){
    //     res.send({status:400, message: "Email Already Taken, Please use another email!"})
    // }
    if(findUser){
        res.status(400).send({success: false, message: "Email Already Taken, Please use another email!"})
    }

    const newUser = await prisma.user.create({
        data:{
            name: name,
            email: email,
            password: password
        }
    })

    // return res.json({status:200, data: newUser, message: "User created"})
    res.status(200).send({success : true, message : "User created", data: newUser})

}  

// export const getAllUsers = async(req , res) => {
//     console.log('user create function is called;; ')
//     const {name, password, email} = req.body;

//     const findUser = await prisma.user.findUnique({
//         where:{
//             email: email
//         }
//     })
//     console.log('find user ;;; ', findUser);

//     // if(findUser){
//     //     return res.json({status:400, message: "Email Already Taken, Please use another email!"})
//     // }

//     // if(findUser){
//     //     res.send({status:400, message: "Email Already Taken, Please use another email!"})
//     // }
//     if(findUser){
//         res.status(400).send({success: false, message: "Email Already Taken, Please use another email!"})
//     }

//     const newUser = await prisma.user.create({
//         data:{
//             name: name,
//             email: email,
//             password: password
//         }
//     })

//     // return res.json({status:200, data: newUser, message: "User created"})
//     res.status(200).send({success : true, message : "User created"})

// }  

export const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany();  // <- this line fetches all users
    res.status(200).json({success:true, users: users});
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};