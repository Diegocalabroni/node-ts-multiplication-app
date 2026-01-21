import { yarg } from "./config/plugins/yargs";
import { ServerApp } from "./presentation/server-app";


(async() => {
    await main();
})()


async function main() {
    const {b: base, l: limit, s: show, n: name, d: destination } = yarg;

    console.log(yarg);
ServerApp.run({base, limit, show, name, destination});
}