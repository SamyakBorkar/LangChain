#!/usr/bin/env node
import inquirer from "inquirer";
import chalk from "chalk";
// import { Ollama } from "langchain/llms/ollama";
import { Ollama } from "@langchain/community/llms/ollama";

console.log(chalk.cyanBright("🤖 Ollama Chatbot (LLaMA 3)"));
console.log(chalk.gray("Type 'exit' to quit.\n"));

// Initialize the Ollama model
const model = new Ollama({
  baseUrl: "http://localhost:11434", // default Ollama server
  model: "llama3", // model name
});

async function main() {
  while (true) {
    // Take user input
    const { userInput } = await inquirer.prompt([
      {
        type: "input",
        name: "userInput",
        message: chalk.yellow("You:"),
      },
    ]);

    // Exit command
    if (userInput.toLowerCase() === "exit") {
      console.log(chalk.green("👋 Goodbye!"));
      process.exit(0);
    }

    // Generate model response
    try {
      const response = await model.invoke(userInput);
      console.log(chalk.blueBright(`\nAI: ${response}\n`));
    } catch (err) {
      console.error(chalk.red("Error connecting to Ollama:"), err.message);
    }
  }
}

main();
