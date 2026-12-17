module.exports = {
  default: {
    paths: ['tests/features/**/*.feature'],
    require: ['tests/steps/**/*.ts'],
    requireModule: ['ts-node/register'],
    format: ['summary', 'json:tests/report/report.json'],
    formatOptions: { snippetInterface: 'async-await' }
  }
}
