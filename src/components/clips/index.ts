import { computer } from "./computer";
import type { Scene } from "./kit";
import { medical } from "./medical";
import { more } from "./more";
import { people } from "./people";

/** Keyed by `field/sub-field`. A sub field without an entry shows no clip. */
export const scenes: Record<string, Scene> = { ...computer, ...medical, ...people, ...more };
