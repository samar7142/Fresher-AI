import jwt from 'jsonwebtoken'
const isAuth = async (req , res , next)=> {
    try {
        let {token} = req.cookies
        if(!token){
            return res.status(400).json({message: "Unauthorized Access"})
        }
        const verifyToken = jwt.verify(token, process.env.JWT_SECRET)
        if(!verifyToken){
            return res.status(400).json({message: "Unauthorized Access"})
        }
        req.userId = verifyToken.userId
        next()
    } catch (error) {
        return res.status(500).json({message: `isAuth error:- ${error}`})
    }
}

export default isAuth