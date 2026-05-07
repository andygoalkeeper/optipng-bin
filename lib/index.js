'use strict';
const fs = require('fs');
const path = require('path');
const BinWrapper = require('bin-wrapper');
const pkg = require('../package.json');
const platform = process.platform;
const arch = process.arch;

if (platform === 'darwin') {
	fs.copyFileSync(path.join(__dirname, '../vendor/macos/optipng'), path.join(__dirname, '../vendor/optipng'));
} else if (platform === 'win32') {
	fs.copyFileSync(path.join(__dirname, `../vendor/win/optipng.exe`), path.join(__dirname, '../vendor/optipng.exe'));
} else {
	fs.copyFileSync(path.join(__dirname, `../vendor/${platform}/${arch}/optipng`), path.join(__dirname, '../vendor/optipng'));
}

module.exports = new BinWrapper()
	.use(process.platform === 'win32' ? 'optipng.exe' : 'optipng')
	.dest(path.join(__dirname, '../vendor'));
