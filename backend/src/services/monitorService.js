const axios = require("axios");
const prisma = require("../config/db");

async function checkAPI(monitor) {
    const startTime = Date.now();

    try {
        const response = await axios({
            method: monitor.method,
            url: monitor.url,
            timeout: 10000
        });

        const responseTime = Date.now() - startTime;

        const log = await prisma.monitoringLog.create({
            data: {
                apiId: monitor.id,
                responseTime,
                statusCode: response.status,
                isUp: true
            }
        });

        return log;

    } catch (error) {
        const responseTime = Date.now() - startTime;

        const statusCode = error.response
            ? error.response.status
            : null;

        const log = await prisma.monitoringLog.create({
            data: {
                apiId: monitor.id,
                responseTime,
                statusCode,
                isUp: false,
                error: error.message
            }
        });

        return log;
    }
}

module.exports = { checkAPI };