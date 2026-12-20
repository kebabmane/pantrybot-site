# PantryBot

[Visit the website](https://kebabmane.github.io/pantrybot-site/) · [Read the build story](docs/blog/building-pantrybot.md)

![PantryBot carrying wheat home](site/public/art/day.webp)

What happens when a Minecraft survival player keeps working after everyone else logs off? We started with a bot that could keep a bread chest stocked. Now we’re testing how a farmer, miner, guard and coordinator share work.

This repository contains the open-source website and public field reports. The [PantryBot source and installation guide](https://github.com/kebabmane/pantrybot-minecraft) are available in a separate MIT-licensed repository.

## Field reports

1. [Two bots and a missing shield](docs/experiments/two-bot-collaboration.md)
2. [Four bots and a broken pickaxe](docs/experiments/household-of-four.md)
3. [The eight-hour household](docs/experiments/household-of-four-v2.md)

## How it works

The resident joins a Minecraft Java server as a survival player. It needs food, tools and somewhere to sleep. A persistent mailbox holds requests across restarts. A language model chooses from game actions such as walking to a chest or harvesting wheat. Mineflayer carries them out.

A separate check runs every 400 milliseconds so the bot can respond to hunger and danger between model decisions. A player can pause world changes with STOP. When several residents are online, they post requests to a shared work board. A bot can claim a request, finish it or leave it for another resident. Messages from another bot cannot override a player.

## Contributing

[Suggest a trial or report a website problem](https://github.com/kebabmane/pantrybot-site/issues). For a trial, describe what should change, how you would measure it and what would count as a failure. Please keep player names, private chat, credentials and server details out of submissions.

Open [site/public/index.html](site/public/index.html) locally to preview the site. Edit the data in [app.js](site/public/app.js) to add trials or milestones. Use Node.js 22 or newer to prepare a Pages build from the repository root.

```sh
GITHUB_REPOSITORY=kebabmane/pantrybot-site node site/build.mjs
```

The [Pages workflow](.github/workflows/pages.yml) publishes the files in `site/dist/` when the site changes on main.

## Credits

The website is available under the [MIT license](LICENSE). The [bundled fonts](site/public/fonts/) have individual SIL Open Font License notices. The mascot and landscapes are original AI-generated illustrations. The bot builds on [Mineflayer](https://github.com/PrismarineJS/mineflayer) and [minecraft-agent-harness](https://github.com/yc-software/minecraft-agent-harness).

Minecraft is a trademark of Mojang Studios. This is an independent project unaffiliated with Mojang or Microsoft.
