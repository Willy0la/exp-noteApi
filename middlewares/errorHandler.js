const errorHandler =(err,req,res,next)=>{
    //debug error message and status code
    console.error(err.message)
    console.log(err.statusCode)
    
    //handles the statuscode error
    let statusCode = err.statusCode || 500;
    //this handles the error message, 
    let message = err.message || "Server Error";

    //handles mongo object  error
    if(err.name === "CastError"){
        statusCode = 404;
        message = "Resource. not found"
    }
//handles duplicated resources

    if(err.code === 11000){
        statusCode = 400;
        message = "Duplicated resources"
    }
//Maps all validation error messages into one string.
        if(err.name === "ValidationError"){
        statusCode = 400;
        message = Object.values(err.errors).map((value)=> value.message).join(' ,')
    }

    //prevent double sending headers
    if(!res.headersSent){
        res.status(statusCode).json({success:false , message})
    }else{
        next(err)
    }

}
export default errorHandler