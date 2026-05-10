const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  
  if (process.env.NODE_ENV === "production") {
    return res.status(500).json({ 
      success: false, 
      message: "Server Error" 
    });
  }

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Server Error",
    stack: err.stack,
  });
};

module.exports = errorHandler;
