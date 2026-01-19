#!/usr/bin/env bun

const args = process.argv.slice(2)
const command = args[0]

function printHelp() {
	console.log(`
vector - CLI tool

Usage:
  vector <command> [options]

Commands:
  help      Show this help message
  version   Show version

Options:
  --help    Show help
`)
}

function printVersion() {
	console.log('vector v0.0.1')
}

switch (command) {
	case 'help':
	case '--help':
	case '-h':
	case undefined:
		printHelp()
		break
	case 'version':
	case '--version':
	case '-v':
		printVersion()
		break
	default:
		console.error(`Unknown command: ${command}`)
		printHelp()
		process.exit(1)
}
