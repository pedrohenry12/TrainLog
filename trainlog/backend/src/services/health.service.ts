export function getHealthStatus() {
  return {
    status: "OK",
    message: "TRAINLOG API está funcionando!",
    timestamp: new Date().toISOString()
  };
}