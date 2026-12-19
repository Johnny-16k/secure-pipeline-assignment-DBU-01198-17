// Credentials are now read from the environment, never hardcoded
const config = {
  awsAccessKeyId: process.env.AWS_KEY,
  awsSecretAccessKey: process.env.AWS_SECRET
};

module.exports = config;
