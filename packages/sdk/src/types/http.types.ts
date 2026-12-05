// {
//     "serviceName": "demo-backend",
//     "method": "GET",
//     "path": "/api/products",
//     "statusCode": 200,
//     "durationMs": 125.43,
//     "timestamp": "2026-12-05T10:00:00.000Z"
// }

export interface HttpTelemetry{
    serviceName:string,
    method: string,
    path: string,
    statusCode:number| null,
    durationMs:number,
    timestamp:string,
    outcome:"completed"|"aborted"
}