// Lambda Web Function entry point
// Lambda provides the listen address via AWS_LAMBDA_HTTP_ENDPOINT
const endpoint = process.env.AWS_LAMBDA_HTTP_ENDPOINT || 'localhost:3000';
const [host, port] = endpoint.split(':');

// Set hostname/port before requiring Next.js standalone server
process.env.HOSTNAME = host;
process.env.PORT = port;

// Start the Next.js standalone server
require('./.next/standalone/server.js');
