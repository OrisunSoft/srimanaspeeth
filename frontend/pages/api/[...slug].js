const expressApp = require('../../api-core/server');

export const config = {
  api: {
    bodyParser: false,
    externalResolver: true,
  },
};

export default function handler(req, res) {
  return expressApp(req, res);
}
