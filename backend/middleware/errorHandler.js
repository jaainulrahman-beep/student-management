const errorHandler = (err,req,res,next) => {
  console.log(err.message)
  const statusCode = err.statusCode || err.status || 500;

  res.status(statusCode).json({message:err.message||"internal server error",success:false})
}

export default errorHandler