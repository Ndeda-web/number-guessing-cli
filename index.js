#!/usr/bin/env node

const readline = require("readline");
const chalk = require("chalk");
const crypto = require("crypto");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion(question) {
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            resolve(answer);
        });
    });
}

function generateRandomNumber() {
  return crypto.randomInt(1, 101);
}


async function playGame(highScores) {
    console.log(chalk.blue("\n🎮 Welcome to the Number Guessing Game!"));
    console.log(chalk.cyan("I'm thinking of a number between 1 and 100."));

    console.log(chalk.yellow("\nSelect difficulty level:"));
    console.log("1. Easy (10 chances)");
    console.log("2. Medium (5 chances)");
    console.log("3. Hard (3 chances)");

    const choice = await askQuestion("Enter your choice (1/2/3): ");

  let chances, level;

  if (choice === "1") {
    chances = 10;
    level = "Easy";
  } else if (choice === "2") {
    chances = 5;
    level = "Medium";
  } else if (choice === "3") {
    chances = 3;
    level = "Hard";
  } else {
    console.log(chalk.red("Invalid choice. Defaulting to Medium."));
    chances = 5;
    level = "Medium";
  }

  const secretNumber = generateRandomNumber();
  let attempts = 0;
  const startTime = Date.now();

  console.log(chalk.green(`\nYou selected ${level} difficulty.`));
  console.log(chalk.green("Let's start the game!"));

  while (attempts < chances) {
    const guessInput = await askQuestion(chalk.white("Enter your guess: "));
    const guess = Number(guessInput);

    if (isNaN(guess)) {
      console.log(chalk.red("Please enter a valid number."));
      continue;
    }

    attempts++;

    // 💡 HINT SYSTEM
    if (attempts === 2) {
      const evenOdd = secretNumber % 2 === 0 ? "even" : "odd";
      console.log(chalk.magenta(`💡 Hint: The number is ${evenOdd}.`));
    }

    if (attempts === 3) {
      const lower = Math.max(secretNumber - 10, 1);
      const upper = Math.min(secretNumber + 10, 100);
      console.log(chalk.magenta(`💡 Hint: The number is between ${lower} and ${upper}.`));
    }

    if (guess === secretNumber) {
      const timeTaken = ((Date.now() - startTime) / 1000).toFixed(2);

      console.log(chalk.green("\n🎉 Congratulations!"));
      console.log(chalk.green(`You guessed the number in ${attempts} attempts.`));
      console.log(chalk.green(`Time taken: ${timeTaken} seconds.`));

      if (!highScores[level] || attempts < highScores[level]) {
        highScores[level] = attempts;
        console.log(chalk.yellow("🔥 New High Score!"));
      }
      return;
    }

    if (guess < secretNumber) {
      console.log(chalk.red("Incorrect! The number is greater."));
    } else {
      console.log(chalk.red("Incorrect! The number is less."));
    }
  }

  console.log(chalk.red("\n❌ You've run out of chances!"));
  console.log(chalk.red(`The correct number was ${secretNumber}.`));
}

async function main() {
  const highScores = {};

  while (true) {
    await playGame(highScores);
    const again = await askQuestion(chalk.cyan("\nPlay again? (y/n): "));

    if (again.toLowerCase() !== "y") {
      console.log(chalk.blue("\nThanks for playing!"));
      console.log(chalk.yellow("🏆 High Scores:"));
      for (const level in highScores) {
        console.log(chalk.green(`${level}: ${highScores[level]} attempts`));
      }
      rl.close();
      break;
    }
  }
}

main();


