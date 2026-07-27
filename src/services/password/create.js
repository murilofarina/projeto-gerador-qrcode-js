import chalk from "chalk"
import handle from "./handle.js";

async function createPassword() {
    console.log(chalk.green("\npassword: "));
    const password = await handle();
    console.log(password);
    console.log("\n");
}

export default createPassword;
