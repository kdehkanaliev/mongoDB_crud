let err = (err, req, res, next) => {
  res.status(400).json({
    status: "error",
    message: err.message,
  });
};

export default err;
