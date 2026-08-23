export function successHandler(res, payload) {
    const { statusCode, message, data } = payload;
    return res.status(payload.statusCode).json({
        success: true,
        statusCode,
        message,
        data,
    });
}
//# sourceMappingURL=successHandler.js.map