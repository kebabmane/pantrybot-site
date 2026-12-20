# Building PantryBot

We wanted to log back into our survival world and find bread in the chest. That meant giving a bot a way to remember a request overnight, find food for itself and survive the trip home.

## A decision every few steps

One hour of observation gave us 584 model calls. The bot spent 49% of its time waiting for a model response, 43% taking game actions and 8% idle. While leading animals it would walk a few steps, stop, and ask the model whether the animal was still following.

We moved the walk and the wait into a single game tool. We also made feeding approach the animal first and trimmed old tool results from requests.

| Measure | Before | After |
| --- | ---: | ---: |
| Calls per minute | 9.7 | 6.8 |
| Average input tokens | 56,000 | 38,000 |
| Time waiting on the model | 49% | 40% |

These were observations around a group of changes. We cannot assign the gain to any one of them.

## The case of the missing wheat

Seven of thirteen harvests failed to collect wheat. The animal-leading tool also failed on its first trip. Both tools had loaded the pathfinder library incorrectly, and our tests always substituted a stand-in. We corrected the import and added a test that loaded the real library. The next two samples collected wheat on nine of nine and then 27 of 27 harvests.

## An expensive walk home

After the bot crossed a hundred blocks to find a cow, skeletons killed it. We sent it back and the same thing happened again. We added a short memory of dangerous locations, a food check before travelling and a standing goal to make armour. During a later seven-hour observation, the shared chest held eight to thirteen loaves. The bot still died twice.

Getting enough iron for armour became the first big test for a team. [The first pair finished with less iron than it started with.](../experiments/two-bot-collaboration.md)
