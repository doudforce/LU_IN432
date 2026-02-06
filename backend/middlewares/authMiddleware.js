const jwt = require('jsonwebtoken');

async function auth(req,res,next){
    try{
        console.log("In auth middleware, checking", req.headers['authorization']);

        let header = req.headers['authorization'];

        header = header.replace(/Bearer\s*/gi, '').trim();

        if(!header)
            return res.status(401).json({message:'missing token'});

        //const token=header.split(" ")[1];
        
        if(!jwt.verify(header,process.env.JWT_SECRET_KEY))
            return res.status(401).json({});

        next();
    }catch(err){
        res.status(500).json(err.message);
    }
}

module.exports= auth ;