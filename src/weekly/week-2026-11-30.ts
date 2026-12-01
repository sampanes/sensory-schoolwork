import type { Week } from "./types";

/*
 * The homework sheet splits words into syllables and pairs forms of one word:
 * baking / bake, driving / drive, echoes / echo. Months keep their capitals;
 * the spelling screen matches letters regardless of case.
 */
export const WEEK_2026_11_30: Week = {
  id: "week-2026-11-30",
  weekOf: "2026-11-30",
  words: [
    { word: "doctor", sentence: "The doctor listened to my heart with a stethoscope." },
    { word: "size", sentence: "These shoes are the wrong size for my feet." },
    { word: "December", sentence: "Winter starts in December, and the days are short." },
    { word: "dozen", sentence: "A dozen eggs means twelve eggs in the box." },
    { word: "there", sentence: "Put your boots over there by the door." },
    { word: "tax", sentence: "We paid a little tax when we bought the toy." },
    { word: "number", sentence: "Can you write the number seven on the board?" },
    { word: "October", sentence: "The leaves turn orange and red in October." },
    { word: "reason", sentence: "There is a good reason to wear a coat today." },
    { word: "fifth", sentence: "Friday is the fifth day of the school week." },
    { word: "baking", sentence: "Grandma is baking bread, and the kitchen smells warm." },
    { word: "bake", sentence: "We will bake a cake for the party." },
    { word: "bowl", sentence: "I ate a bowl of soup for lunch." },
    { word: "cheap", sentence: "The toy was cheap, so it broke right away." },
    { word: "cheerful", sentence: "The cheerful puppy wagged its tail at everyone." },
    { word: "chicken", sentence: "The chicken laid an egg in the straw." },
    { word: "driving", sentence: "Mom is driving us to the park today." },
    { word: "drive", sentence: "Dad will drive the car to the store." },
    { word: "echoes", sentence: "My voice echoes when I shout in the tunnel." },
    { word: "echo", sentence: "I heard an echo when I yelled in the cave." },
    { word: "fairy", sentence: "The fairy in the story had shiny wings." },
    { word: "knock", sentence: "Please knock on the door before you come in." },
    { word: "leather", sentence: "My belt is made of brown leather." },
    { word: "linen", sentence: "The linen sheets felt cool on my bed." },
    { word: "mixture", sentence: "Stir the mixture of flour and eggs in the bowl." },
    { word: "nation", sentence: "Every nation has a flag of its own." },
    { word: "pause", sentence: "Press pause so we can get a snack." },
    { word: "peace", sentence: "The library is a place of peace and quiet." },
    { word: "permission", sentence: "Ask for permission before you take a cookie." },
    { word: "rough", sentence: "The tree bark felt rough under my hand." },
  ],
  mazes: [
    { sentence: "Mom is baking a dozen cookies", picture: "A mom pulling a tray of twelve cookies from the oven." },
    { sentence: "The chicken ate from a bowl", picture: "A hen pecking corn out of a blue bowl." },
    { sentence: "Dad will drive us to the doctor", picture: "A dad at the wheel of a car parked by a clinic." },
    { sentence: "I hear an echo in the cave", picture: "A child calling out at the mouth of a dark cave." },
    { sentence: "The cheerful fairy waved her wand", picture: "A smiling fairy with sparkly wings waving a wand." },
    { sentence: "Please knock before you come in", picture: "A hand knocking on a closed bedroom door." },
    { sentence: "Leaves fall in October", picture: "Orange and red leaves falling from a tree." },
    { sentence: "I came in fifth in the race", picture: "A child crossing the finish line with a number 5 ribbon." },
  ],
};
