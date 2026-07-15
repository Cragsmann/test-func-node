const handle = async (context) => {
  const { log } = context;
  log.info('Function invoked');

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: { message: 'Hello from test-func-node!' },
  };
};

module.exports = { handle };
// save test// save test// save test// save test// save test