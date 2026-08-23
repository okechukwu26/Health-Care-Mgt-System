export async function errorHandler(err, req, res, next) {
    if (err.name === "ValidationError")
        err.statusCode = 400;
    console.log("error", err);
    return res.status(err.statusCode || 500).json({
        success: false,
        status: err.status,
        statusCode: err.statusCode,
        message: err.message,
    });
}
//# sourceMappingURL=errorHandler.js.map