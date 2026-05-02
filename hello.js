function greet(args) {
  if (args.length > 0) {
    return `Hello, ${args.join(", ")}!`;
  }
  return "Hello Claude Code";
}

if (require.main === module) {
  console.log(greet(process.argv.slice(2)));
}

module.exports = { greet };
