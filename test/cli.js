'use strict';

var assert = require('assert');
var path = require('path');
var spawnSync = require('child_process').spawnSync;
var cli = path.resolve(__dirname, '../cli.js');
var version = require('../package.json').version;

describe('CLI version', function() {
  it('should print the package version without an input file', function() {
    var result = spawnSync(process.execPath, [cli, '--version'], {encoding: 'utf8'});
    assert.ifError(result.error);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.trim(), version);
    assert.equal(result.stderr, '');
  });
});
