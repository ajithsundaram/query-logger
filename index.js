import { Tail } from 'tail';
// const chalk = require('chalk');
import fs  from 'fs';
import chalk from 'chalk';


const LOG_PATH = "/var/lib/mysql/query.log";

if (!fs.existsSync(LOG_PATH)) {
  console.error(chalk.red(`Log file not found at ${LOG_PATH}`));
  process.exit(1);
}

console.log(chalk.blue(`🕵️ Tailing MySQL query log at ${LOG_PATH}\n`));

const tail = new Tail(LOG_PATH, { fromBeginning: false });

tail.on("line", (data) => {
  if (data.includes("Query")) {
    const time = new Date().toISOString();
    const query = data.split("Query")[1].trim();
    console.log(`[${chalk.gray(time)}] ${chalk.green('SQL')} → ${chalk.yellow(query)}`);
  }
});

tail.on("error", (error) => {
  console.error(chalk.red("Error reading log file:"), error);
});
