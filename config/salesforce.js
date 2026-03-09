/**
 * Salesforce Org Connection Config
 *
 * Reads credentials from environment variables (.env).
 * To wire up: fill in .env and install a dotenv loader,
 * or set environment variables in your shell / CI before running scripts.
 *
 * Usage in scripts:
 *   const sf = require('./config/salesforce');
 *   console.log(sf.orgUrl);
 */

// Uncomment if using dotenv:
// require('dotenv').config();

module.exports = {
  /** Salesforce org login URL, e.g. https://your-org.my.salesforce.com */
  orgUrl: process.env.SF_ORG_URL || '',

  /** OAuth access token — obtain via: sf org display --target-org <alias> */
  accessToken: process.env.SF_ACCESS_TOKEN || '',

  /** Data Cloud dataspace name (default unless custom dataspace configured) */
  dataspace: process.env.SF_DATASPACE || 'default',

  /** Data Cloud dataset / website connector ID */
  datasetId: process.env.SF_DATASET_ID || '',

  /** sf CLI org alias for command-line operations */
  orgAlias: process.env.SF_ORG_ALIAS || '',
};
