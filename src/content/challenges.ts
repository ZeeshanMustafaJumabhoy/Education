import { z } from "zod";
import { challengeSchema, type Challenge } from "../lib/schema";

const round = (question: string, answer: number, why: string, ...choices: string[]) => ({ question, answer, why, choices });

export const challenges: Record<string, Challenge> = z.record(z.string(), challengeSchema).parse({
  "artificial-intelligence": {
    title: "Train the robot",
    rounds: [
      round("You teach a model to spot cats using only photos of white cats. It sees a black cat. What is likely?", 1, "A model learns from its examples. Narrow examples give narrow results.", "It will surely get it right", "It may miss it", "It will refuse to answer"),
      round("Which gives a fairer test of a model?", 0, "Testing on new examples shows whether it learned or only memorised.", "Photos it has never seen", "The photos it learned from"),
      round("Your model is right 95 times in 100, but the 5 errors all hit one group of people. You...", 2, "An average can hide unfairness. Look at who is affected.", "Release it, 95 is high", "Hide the errors", "Investigate and fix it first"),
    ],
  },
  "software-engineering": {
    title: "Catch the bug",
    rounds: [
      round("A loop should print 1 to 5 but stops at 4. The rule is: keep going while i < 5. What fixes it?", 1, "'Less than or equal to' includes 5. This is a classic off-by-one bug.", "while i > 5", "while i <= 5", "while i < 4"),
      round("An app crashes when the name box is empty. Best fix?", 2, "Good software expects empty and unusual input.", "Tell users never to leave it empty", "Restart the app", "Check for empty input and show a message"),
      round("Before changing code that works, you should first...", 0, "A test tells you if the change broke something.", "Have a test that shows it works", "Delete the old version", "Change many files at once"),
    ],
  },
  "cyber-security": {
    title: "Spot the threat",
    rounds: [
      round("A message says: 'You won a prize! Enter your password in 10 minutes.' This is...", 1, "Urgency and a password request are classic scam signs.", "A lucky day", "Probably a scam", "Safe if it has a logo"),
      round("Which password is strongest?", 2, "Long, unusual phrases are far harder to guess.", "123456", "yourname2010", "mango-train-cloud-sofa-92"),
      round("You find a weakness in your school website. You...", 0, "Testing or using a weakness without permission is against the law. Report it.", "Tell a responsible adult, without using it", "Log in to prove it", "Post it online"),
    ],
  },
  "data-science": {
    title: "Read the numbers",
    rounds: [
      round("Ice cream sales and sunburn rise together. Does ice cream cause sunburn?", 1, "Both rise in hot weather. Moving together is not the same as causing.", "Yes", "No, hot weather affects both"),
      round("Five friends score 2, 3, 3, 4 and 98. Which describes a typical score better?", 0, "One very large value pulls the average up. The middle value resists that.", "The middle value, 3", "The average, 22"),
      round("A poll of only your own class says everyone loves cricket. You can say...", 2, "A small, narrow group does not speak for everyone.", "The whole country loves cricket", "Nobody else likes it", "Your class likes cricket, for others we need more data"),
    ],
  },
});
