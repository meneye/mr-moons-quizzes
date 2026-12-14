import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ChevronLeft,
  CheckCircle,
  XCircle,
  Flame,
  Clock,
  X,
  User,
  RotateCcw,
  Shield,
  LogOut,
  Trophy,
  Radio,
  Users,
  Play,
  Bot,
  ArrowRight,
  Calendar,
  Calculator,
  Brain,
  Check,
  Edit3
} from 'lucide-react';

// ==========================================
// 1. DATA & CONFIGURATION
// ==========================================

const ADMIN_ACCOUNTS = [
  { username: 'Mr.Moon', displayName: 'Mr.Moon', password: '7777', role: 'Head Admin' },
  { username: 'Ms.Lucy', displayName: 'Ms.Lucy', password: '7777', role: 'Host Admin' },
  { username: 'Mrs.Burt', displayName: 'Mrs.Burt', password: '7777', role: 'Host Admin' },
  { username: 'Ms.Zaya', displayName: 'Ms.Zaya', password: '7777', role: 'Host Admin' }
];

const PEG_DATA = [
  { num: 0, word: "Egg", emoji: "🥚" },
  { num: 1, word: "Mirror", emoji: "🪞" },
  { num: 2, word: "Swan", emoji: "🦢" },
  { num: 3, word: "Fork", emoji: "🍴" },
  { num: 4, word: "Car", emoji: "🚗" },
  { num: 5, word: "Glove", emoji: "🧤" },
  { num: 6, word: "Whistle", emoji: "😙", image: "/pegs/Whistle.png" },
  { num: 7, word: "Rainbow", emoji: "🌈" },
  { num: 8, word: "Snowman", emoji: "⛄" },
  { num: 9, word: "Balloon", emoji: "🎈" },
  { num: 10, word: "Drum", emoji: "🥁" },
  { num: 11, word: "Ski", emoji: "🎿" },
  { num: 12, word: "Sun", emoji: "☀️" },
  { num: 13, word: "Teenager", emoji: "👦" },
  { num: 14, word: "Heart", emoji: "❤️" },
  { num: 15, word: "Tennis", emoji: "🎾" },
  { num: 16, word: "Driver's License", emoji: "🪪" },
  { num: 17, word: "Magazine", emoji: "📰" },
  { num: 18, word: "Octopus", emoji: "🐙" },
  { num: 19, word: "Golf", emoji: "⛳" },
  { num: 20, word: "Crown", emoji: "👑" },
  { num: 21, word: "Polling Station", emoji: "🗳️" },
  { num: 22, word: "Bingo Ball", emoji: "🎱" },
  { num: 23, word: "Jersey", emoji: "🎽" },
  { num: 24, word: "Clapperboard", emoji: "🎬" },
  { num: 25, word: "Present", emoji: "🎁" },
  { num: 26, word: "Foot", emoji: "🦶" },
  { num: 27, word: "Land", emoji: "🏝️" },
  { num: 28, word: "Saturn", emoji: "🪐" },
  { num: 29, word: "Calendar", emoji: "📅" },
  { num: 30, word: "Seal", emoji: "🦭" },
  { num: 31, word: "Fireworks", emoji: "🎆" },
  { num: 32, word: "Teeth", emoji: "🦷" },
  { num: 33, word: "Mickey Mouse", emoji: "🐭" },
  { num: 34, word: "Pizza", emoji: "🍕" },
  { num: 35, word: "Camera", emoji: "📷" },
  { num: 36, word: "Compass", emoji: "🧭" },
  { num: 37, word: "Hand", emoji: "✋" },
  { num: 38, word: "Thermometer", emoji: "🌡️" },
  { num: 39, word: "Tank", emoji: "🪖" },
  { num: 40, word: "Thief", emoji: "🥷" },
  { num: 41, word: "Mozart", emoji: "🎹" },
  { num: 42, word: "Oil Barrel", emoji: "🛢️" },
  { num: 43, word: "Grinch", emoji: "👹" },
  { num: 44, word: "Twins", emoji: "👯" },
  { num: 45, word: "Dove", emoji: "🕊️" },
  { num: 46, word: "Diaper", emoji: "🧷" },
  { num: 47, word: "Airplane", emoji: "✈️" },
  { num: 48, word: "Cello", emoji: "🎻" },
  { num: 49, word: "Moose", emoji: "🦌" },
  { num: 50, word: "Flag", emoji: "🚩" },
  { num: 51, word: "Aliens", emoji: "👽" },
  { num: 52, word: "Cards", emoji: "🃏" },
  { num: 53, word: "Joker", emoji: "🤡" },
  { num: 54, word: "Rubik's Cube", emoji: "🧊" },
  { num: 55, word: "Double Nickel", emoji: "🪙" },
  { num: 56, word: "Shopping Mall", emoji: "🛍️" },
  { num: 57, word: "Ketchup", emoji: "🍅" },
  { num: 58, word: "Lego", emoji: "🧱" },
  { num: 59, word: "Slide", emoji: "🛝" },
  { num: 60, word: "Watch", emoji: "⌚" },
  { num: 61, word: "Barbie Doll", emoji: "👱‍♀️" },
  { num: 62, word: "Guitar", emoji: "🎸" },
  { num: 63, word: "Color TV", emoji: "📺" },
  { num: 64, word: "Chessboard", emoji: "♟️" },
  { num: 65, word: "Dinosaur", emoji: "🦖" },
  { num: 66, word: "Evil", emoji: "😈" },
  { num: 67, word: "ATM", emoji: "🏧" },
  { num: 68, word: "Bee", emoji: "🐝" },
  { num: 69, word: "Astronaut", emoji: "🧑‍🚀" },
  { num: 70, word: "Hockey", emoji: "🏒" },
  { num: 71, word: "Starbucks", emoji: "☕" },
  { num: 72, word: "Water", emoji: "💧" },
  { num: 73, word: "Cell Phone", emoji: "📱" },
  { num: 74, word: "Calculator", emoji: "🖩" },
  { num: 75, word: "Diamond", emoji: "💎" },
  { num: 76, word: "Mattress", emoji: "🛏️" },
  { num: 77, word: "Lottery Ticket", emoji: "🎫" },
  { num: 78, word: "Vinyl Record", emoji: "💿" },
  { num: 79, word: "Key", emoji: "🔑" },
  { num: 80, word: "Tower Floor", emoji: "🏢" },
  { num: 81, word: "Sudoku", emoji: "🔢" },
  { num: 82, word: "NBA", emoji: "🏀" },
  { num: 83, word: "Wrestler", emoji: "🤼" },
  { num: 84, word: "Apple Mac", emoji: "💻" },
  { num: 85, word: "Paper", emoji: "📄" },
  { num: 86, word: "Comet", emoji: "☄️" },
  { num: 87, word: "Boomerang", emoji: "🪃" },
  { num: 88, word: "Piano", emoji: "🎹" },
  { num: 89, word: "Mummy", emoji: "🤕" },
  { num: 90, word: "Soccerball", emoji: "⚽" },
  { num: 91, word: "Pokemon", emoji: "⚡" },
  { num: 92, word: "Cartoon Network", emoji: "📺" },
  { num: 93, word: "Volcano", emoji: "🌋" },
  { num: 94, word: "Coca Cola", emoji: "🥤" },
  { num: 95, word: "Briefcase", emoji: "💼" },
  { num: 96, word: "Smiley Face", emoji: "😊" },
  { num: 97, word: "Harry Potter", emoji: "🧙‍♂️" },
  { num: 98, word: "Playstation", emoji: "🎮" },
  { num: 99, word: "Ice Cream", emoji: "🍦" },
  { num: 100, word: "Trophy", emoji: "🏆" }
];

const PEG_WORD_BY_NUM = Object.fromEntries(PEG_DATA.map(p => [p.num, p.word]));

const PRESIDENT_IMAGES = [
  "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Gilbert_Stuart_Williamstown_Portrait_of_George_Washington.jpg/400px-Gilbert_Stuart_Williamstown_Portrait_of_George_Washington.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/John_Adams%2C_Gilbert_Stuart%2C_c1800_1815.jpg/400px-John_Adams%2C_Gilbert_Stuart%2C_c1800_1815.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Thomas_Jefferson_by_Rembrandt_Peale%2C_1800.jpg/400px-Thomas_Jefferson_by_Rembrandt_Peale%2C_1800.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/James_Madison.jpg/400px-James_Madison.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/James_Monroe_White_House_portrait_1819.jpg/400px-James_Monroe_White_House_portrait_1819.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/John_Quincy_Adams_by_GPA_Healy_1858.jpg/400px-John_Quincy_Adams_by_GPA_Healy_1858.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Andrew_jackson_head.jpg/400px-Andrew_jackson_head.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Martin_Van_Buren.jpg/400px-Martin_Van_Buren.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/William_Henry_Harrison_daguerreotype_edit.jpg/400px-William_Henry_Harrison_daguerreotype_edit.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/John_Tyler.jpg/400px-John_Tyler.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/James_Polk_restored.jpg/400px-James_Polk_restored.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Zachary_Taylor_restored_and_cropped.jpg/400px-Zachary_Taylor_restored_and_cropped.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Millard_Fillmore.jpg/400px-Millard_Fillmore.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Franklin_Pierce.jpg/400px-Franklin_Pierce.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/James_Buchanan.jpg/400px-James_Buchanan.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Abraham_Lincoln_O-77_matte_collodion_print.jpg/400px-Abraham_Lincoln_O-77_matte_collodion_print.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Andrew_Johnson_photo_portrait_head_and_shoulders%2C_c1870-1880-Edit1.jpg/400px-Andrew_Johnson_photo_portrait_head_and_shoulders%2C_c1870-1880-Edit1.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Ulysses_S_Grant_by_Brady_1870-sq.jpg/400px-Ulysses_S_Grant_by_Brady_1870-sq.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/President_Rutherford_Hayes_1870_-_1880_Restored.jpg/400px-President_Rutherford_Hayes_1870_-_1880_Restored.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/James_Abram_Garfield%2C_photo_portrait_seated.jpg/400px-James_Abram_Garfield%2C_photo_portrait_seated.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Chester_Alan_Arthur.jpg/400px-Chester_Alan_Arthur.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Grover_Cleveland_-_NARA_-_518139_%28cropped%29.jpg/400px-Grover_Cleveland_-_NARA_-_518139_%28cropped%29.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Benjamin_Harrison_vicere.jpg/400px-Benjamin_Harrison_vicere.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Grover_Cleveland_-_NARA_-_518139_%28cropped%29.jpg/400px-Grover_Cleveland_-_NARA_-_518139_%28cropped%29.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/McKinley_by_Courtney_April_1898.jpg/400px-McKinley_by_Courtney_April_1898.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/President_Roosevelt_-_Pach_Bros.jpg/400px-President_Roosevelt_-_Pach_Bros.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/William_Howard_Taft_University_of_Houston.jpg/400px-William_Howard_Taft_University_of_Houston.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Woodrow_Wilson_1912_retouched.jpg/400px-Woodrow_Wilson_1912_retouched.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Warren_G_Harding-Harris_%26_Ewing.jpg/400px-Warren_G_Harding-Harris_%26_Ewing.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Calvin_Coolidge_cph.3g10777_%28cropped%29.jpg/400px-Calvin_Coolidge_cph.3g10777_%28cropped%29.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/President_Hoover_portrait.jpg/400px-President_Hoover_portrait.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/FDR_1944_Color_Portrait.jpg/400px-FDR_1944_Color_Portrait.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/TRUMAN_58-766-06_%28cropped%29.jpg/400px-TRUMAN_58-766-06_%28cropped%29.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Dwight_D._Eisenhower%2C_official_photo_portrait%2C_May_29%2C_1959.jpg/400px-Dwight_D._Eisenhower%2C_official_photo_portrait%2C_May_29%2C_1959.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/John_F._Kennedy%2C_White_House_color_photo_portrait.jpg/400px-John_F._Kennedy%2C_White_House_color_photo_portrait.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/37_Lyndon_Johnson_3x4.jpg/400px-37_Lyndon_Johnson_3x4.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Richard_Nixon_presidential_portrait_%281%29.jpg/400px-Richard_Nixon_presidential_portrait_%281%29.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Gerald_Ford_presidential_portrait_%28cropped%29.jpg/400px-Gerald_Ford_presidential_portrait_%28cropped%29.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/JimmyCarterPortrait2.jpg/400px-JimmyCarterPortrait2.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Official_Portrait_of_President_Reagan_1981.jpg/400px-Official_Portrait_of_President_Reagan_1981.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/George_H._W._Bush_presidential_portrait_%28cropped%29.jpg/400px-George_H._W._Bush_presidential_portrait_%28cropped%29.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Bill_Clinton.jpg/400px-Bill_Clinton.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/George-W-Bush.jpeg/400px-George-W-Bush.jpeg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/President_Barack_Obama.jpg/400px-President_Barack_Obama.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Donald_Trump_official_portrait.jpg/400px-Donald_Trump_official_portrait.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Joe_Biden_presidential_portrait.jpg/400px-Joe_Biden_presidential_portrait.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Donald_Trump_official_portrait.jpg/400px-Donald_Trump_official_portrait.jpg"
];

const PRESIDENTS_DATA = [
  { num: 1, correctName: "George Washington", answers: ["Washington", "George Washington"] },
  { num: 2, correctName: "John Adams", answers: ["Adams", "John Adams"] },
  { num: 3, correctName: "Thomas Jefferson", answers: ["Jefferson", "Thomas Jefferson"] },
  { num: 4, correctName: "James Madison", answers: ["Madison", "James Madison"] },
  { num: 5, correctName: "James Monroe", answers: ["Monroe", "James Monroe"] },
  { num: 6, correctName: "John Quincy Adams", answers: ["Adams", "John Quincy Adams", "John Q Adams", "JQ Adams"] },
  { num: 7, correctName: "Andrew Jackson", answers: ["Jackson", "Andrew Jackson"] },
  { num: 8, correctName: "Martin Van Buren", answers: ["Van Buren", "Martin Van Buren", "Buren"] },
  { num: 9, correctName: "William Henry Harrison", answers: ["Harrison", "William Henry Harrison", "William Harrison"] },
  { num: 10, correctName: "John Tyler", answers: ["Tyler", "John Tyler"] },
  { num: 11, correctName: "James K. Polk", answers: ["Polk", "James K. Polk", "James Polk", "James K Polk"] },
  { num: 12, correctName: "Zachary Taylor", answers: ["Taylor", "Zachary Taylor"] },
  { num: 13, correctName: "Millard Fillmore", answers: ["Fillmore", "Millard Fillmore"] },
  { num: 14, correctName: "Franklin Pierce", answers: ["Pierce", "Franklin Pierce"] },
  { num: 15, correctName: "James Buchanan", answers: ["Buchanan", "James Buchanan"] },
  { num: 16, correctName: "Abraham Lincoln", answers: ["Lincoln", "Abraham Lincoln", "Abe Lincoln"] },
  { num: 17, correctName: "Andrew Johnson", answers: ["Johnson", "Andrew Johnson"] },
  { num: 18, correctName: "Ulysses S. Grant", answers: ["Grant", "Ulysses S. Grant", "Ulysses Grant", "Ulysses S Grant"] },
  { num: 19, correctName: "Rutherford B. Hayes", answers: ["Hayes", "Rutherford B. Hayes", "Rutherford Hayes", "Rutherford B Hayes"] },
  { num: 20, correctName: "James A. Garfield", answers: ["Garfield", "James A. Garfield", "James Garfield", "James A Garfield"] },
  { num: 21, correctName: "Chester A. Arthur", answers: ["Arthur", "Chester A. Arthur", "Chester Arthur", "Chester A Arthur"] },
  { num: 22, correctName: "Grover Cleveland", answers: ["Cleveland", "Grover Cleveland"], altOrders: [22, 24] },
  { num: 23, correctName: "Benjamin Harrison", answers: ["Harrison", "Benjamin Harrison"] },
  { num: 24, correctName: "Grover Cleveland", answers: ["Cleveland", "Grover Cleveland"], altOrders: [22, 24] },
  { num: 25, correctName: "William McKinley", answers: ["McKinley", "William McKinley"] },
  { num: 26, correctName: "Theodore Roosevelt", answers: ["Roosevelt", "Theodore Roosevelt", "Teddy Roosevelt"] },
  { num: 27, correctName: "William Howard Taft", answers: ["Taft", "William Howard Taft", "William Taft"] },
  { num: 28, correctName: "Woodrow Wilson", answers: ["Wilson", "Woodrow Wilson"] },
  { num: 29, correctName: "Warren G. Harding", answers: ["Harding", "Warren G. Harding", "Warren Harding", "Warren G Harding"] },
  { num: 30, correctName: "Calvin Coolidge", answers: ["Coolidge", "Calvin Coolidge"] },
  { num: 31, correctName: "Herbert Hoover", answers: ["Hoover", "Herbert Hoover"] },
  { num: 32, correctName: "Franklin D. Roosevelt", answers: ["Roosevelt", "Franklin D. Roosevelt", "Franklin Roosevelt", "Franklin D Roosevelt", "FDR"] },
  { num: 33, correctName: "Harry S. Truman", answers: ["Truman", "Harry S. Truman", "Harry Truman", "Harry S Truman"] },
  { num: 34, correctName: "Dwight D. Eisenhower", answers: ["Eisenhower", "Dwight D. Eisenhower", "Dwight Eisenhower", "Dwight D Eisenhower"] },
  { num: 35, correctName: "John F. Kennedy", answers: ["Kennedy", "John F. Kennedy", "John Kennedy", "John F Kennedy", "JFK"] },
  { num: 36, correctName: "Lyndon B. Johnson", answers: ["Johnson", "Lyndon B. Johnson", "Lyndon Johnson", "Lyndon B Johnson", "LBJ"] },
  { num: 37, correctName: "Richard Nixon", answers: ["Nixon", "Richard Nixon"] },
  { num: 38, correctName: "Gerald Ford", answers: ["Ford", "Gerald Ford"] },
  { num: 39, correctName: "Jimmy Carter", answers: ["Carter", "Jimmy Carter"] },
  { num: 40, correctName: "Ronald Reagan", answers: ["Reagan", "Ronald Reagan"] },
  { num: 41, correctName: "George H.W. Bush", answers: ["Bush", "George H.W. Bush", "George HW Bush", "George H. W. Bush", "George Bush"] },
  { num: 42, correctName: "Bill Clinton", answers: ["Clinton", "Bill Clinton", "William Clinton"] },
  { num: 43, correctName: "George W. Bush", answers: ["Bush", "George W. Bush", "George W Bush", "George Bush"] },
  { num: 44, correctName: "Barack Obama", answers: ["Obama", "Barack Obama"] },
  { num: 45, correctName: "Donald Trump", answers: ["Trump", "Donald Trump"], altOrders: [45, 47] },
  { num: 46, correctName: "Joe Biden", answers: ["Biden", "Joe Biden", "Joseph Biden"] },
  { num: 47, correctName: "Donald Trump", answers: ["Trump", "Donald Trump"], altOrders: [45, 47] }
].map(p => ({
  ...p,
  imageUrl: PRESIDENT_IMAGES[p.num - 1]
}));

const PRESIDENTS_BY_NUM = Object.fromEntries(PRESIDENTS_DATA.map(p => [p.num, p]));

// Human Calendar Data (LOCKED — Speed Math Section)
const HC_CENTURIES = [
  { label: "2000", accepted: ["-2"], displayAnswer: "-2" },
  { label: "1900", accepted: ["-1"], displayAnswer: "-1" },
  { label: "1800", accepted: ["+1", "1"], displayAnswer: "+1" },
  { label: "1700", accepted: ["+3", "3"], displayAnswer: "+3" },
  { label: "1600", accepted: ["-2"], displayAnswer: "-2" }
];

const HC_MONTHS = [
  { name: "January", num: 1, code: 1 },
  { name: "February", num: 2, code: 4 },
  { name: "March", num: 3, code: 4 },
  { name: "April", num: 4, code: 0 },
  { name: "May", num: 5, code: 2 },
  { name: "June", num: 6, code: 5 },
  { name: "July", num: 7, code: 0 },
  { name: "August", num: 8, code: 3 },
  { name: "September", num: 9, code: 6 },
  { name: "October", num: 10, code: 1 },
  { name: "November", num: 11, code: 4 },
  { name: "December", num: 12, code: 6 }
];

// HERO=0, BUN=1, SHOE=2, TREE=3, DOOR=4, HIVE=5, CHICKENS=6
const HC_YEAR_CODES = [
  1, 2, 3, 5, 6, 0, 1, 3, 4, 5,
  6, 1, 2, 3, 4, 6, 0, 1, 2, 4,
  5, 6, 0, 2, 3, 4, 5, 0, 1, 2,
  3, 5, 6, 0, 1, 3, 4, 5, 6, 1,
  2, 3, 4, 6, 0, 1, 2, 4, 5, 6,
  0, 2, 3, 4, 5, 0, 1, 2, 3, 5,
  6, 0, 1, 3, 4, 5, 6, 1, 2, 3,
  4, 6, 0, 1, 2, 4, 5, 6, 0, 2,
  3, 4, 5, 0, 1, 2, 3, 5, 6, 0,
  1, 3, 4, 5, 6, 1, 2, 3, 4, 0
];

const HC_YEARS = HC_YEAR_CODES.map((code, idx) => {
  const yearNum = idx + 1;
  return {
    num: yearNum,
    code,
    hint: PEG_WORD_BY_NUM[yearNum] || `Number ${yearNum}`
  };
});

// Presidents Trivia Question Bank
const PRESIDENTS_TRIVIA_BANK = [
  {
    prompt: "Which president was the first to live in the White House?",
    options: ["George Washington", "John Adams", "Thomas Jefferson", "James Madison"],
    correctIndex: 1
  },
  {
    prompt: "Which president's portrait appears on the U.S. $20 bill?",
    options: ["Andrew Jackson", "Ulysses S. Grant", "Abraham Lincoln", "Thomas Jefferson"],
    correctIndex: 0
  },
  {
    prompt: "Who served the shortest term as U.S. President (only 31 days)?",
    options: ["Zachary Taylor", "James A. Garfield", "William Henry Harrison", "Millard Fillmore"],
    correctIndex: 2
  },
  {
    prompt: "Which president is the ONLY one elected to four terms?",
    options: ["Theodore Roosevelt", "George Washington", "Abraham Lincoln", "Franklin D. Roosevelt"],
    correctIndex: 3
  },
  {
    prompt: "Which president is featured on the U.S. $50 bill?",
    options: ["Ulysses S. Grant", "Andrew Jackson", "Dwight D. Eisenhower", "Harry S. Truman"],
    correctIndex: 0
  },
  {
    prompt: "Who was the youngest person to ever become U.S. President (at age 42)?",
    options: ["John F. Kennedy", "Theodore Roosevelt", "Bill Clinton", "Barack Obama"],
    correctIndex: 1
  },
  {
    prompt: "Which president was the principal author of the Declaration of Independence?",
    options: ["John Adams", "James Madison", "Thomas Jefferson", "James Monroe"],
    correctIndex: 2
  },
  {
    prompt: "Who was the ONLY U.S. President who never married?",
    options: ["James Buchanan", "Martin Van Buren", "Chester A. Arthur", "Herbert Hoover"],
    correctIndex: 0
  },
  {
    prompt: "Which president later served as Chief Justice of the U.S. Supreme Court?",
    options: ["Woodrow Wilson", "Calvin Coolidge", "William Howard Taft", "John Quincy Adams"],
    correctIndex: 2
  },
  {
    prompt: "Who was the first president born in the United States (not a British colony)?",
    options: ["Andrew Jackson", "Martin Van Buren", "James K. Polk", "John Tyler"],
    correctIndex: 1
  },
  {
    prompt: "Which president was the first to serve two non-consecutive terms (#22 & #24)?",
    options: ["Benjamin Harrison", "Grover Cleveland", "William McKinley", "Rutherford B. Hayes"],
    correctIndex: 1
  },
  {
    prompt: "Which president signed the Emancipation Proclamation in 1863?",
    options: ["Ulysses S. Grant", "Andrew Johnson", "Abraham Lincoln", "James Buchanan"],
    correctIndex: 2
  },
  {
    prompt: "Who was the first president to be televised on live TV (in 1939)?",
    options: ["Harry S. Truman", "Dwight D. Eisenhower", "Franklin D. Roosevelt", "John F. Kennedy"],
    correctIndex: 2
  },
  {
    prompt: "Which president was a famous Hollywood movie actor before entering politics?",
    options: ["Gerald Ford", "Jimmy Carter", "Ronald Reagan", "George H.W. Bush"],
    correctIndex: 2
  },
  {
    prompt: "Which president set the goal of landing an American on the Moon?",
    options: ["Lyndon B. Johnson", "John F. Kennedy", "Richard Nixon", "Dwight D. Eisenhower"],
    correctIndex: 1
  }
];

const MATH_CHOICES = [
  { symbol: '+', bg: 'bg-rose-500 hover:bg-rose-400', border: 'border-rose-700', badge: 'bg-rose-700/40' },
  { symbol: '−', bg: 'bg-indigo-500 hover:bg-indigo-400', border: 'border-indigo-700', badge: 'bg-indigo-700/40' },
  { symbol: '×', bg: 'bg-amber-500 hover:bg-amber-400', border: 'border-amber-700', badge: 'bg-amber-700/40' },
  { symbol: '÷', bg: 'bg-emerald-500 hover:bg-emerald-400', border: 'border-emerald-700', badge: 'bg-emerald-700/40' }
];

// ==========================================
// 2. HELPERS, SCORING & SMART IMAGE LOADERS
// ==========================================

const getOrdinal = (n) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

const formatTime = (seconds) => {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
};

// Exact speed-decay + wrong-try penalty scoring (20 to 100 pts)
function calculateQuestionPoints(timeInSeconds, wrongTries = 0) {
  const t = Math.max(0, Number(timeInSeconds) || 0);
  let basePoints = 40;

  if (t <= 1.8) {
    basePoints = 100;
  } else if (t <= 5) {
    basePoints = 100 - ((t - 1.8) / 3.2) * 20;
  } else if (t <= 15) {
    basePoints = 80 - ((t - 5) * 4);
  } else {
    basePoints = 40;
  }

  const rawScore = basePoints - (wrongTries * 20);
  return Math.max(20, Math.round(rawScore));
}

const preloadedUrls = new Set();
function preloadImageUrl(url) {
  if (!url || preloadedUrls.has(url)) return;
  preloadedUrls.add(url);
  const img = new Image();
  img.referrerPolicy = 'no-referrer';
  img.src = url;
}

// Smart image component that tries .png -> .jpg -> emoji fallback
function SmartImage({ src, alt, className, fallbackEmoji, emojiClassName }) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [triedAlternate, setTriedAlternate] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setTriedAlternate(false);
    setFailed(false);
  }, [src]);

  if (!currentSrc || failed) {
    if (fallbackEmoji) {
      return (
        <div className={emojiClassName || "text-[115px] md:text-[150px] leading-none select-none"}>
          {fallbackEmoji}
        </div>
      );
    }
    return null;
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading="eager"
      className={className}
      onError={() => {
        if (!triedAlternate) {
          setTriedAlternate(true);
          if (currentSrc.endsWith('.png')) {
            setCurrentSrc(currentSrc.replace(/\.png$/, '.jpg'));
            return;
          } else if (currentSrc.endsWith('.jpg')) {
            setCurrentSrc(currentSrc.replace(/\.jpg$/, '.png'));
            return;
          }
        }
        setFailed(true);
      }}
    />
  );
}

// President Portrait Loader:
// 1. Tries your local /presidents/ folder first (supports 1.jpg, 1.png, 1.jpeg, 1.webp, or President Name)
// 2. Falls back to the Wikimedia URL with referrerPolicy="no-referrer" (fixes Wikimedia hotlink blocks)
// 3. Never spoils the answer if all sources fail
function PresidentPortrait({ num, correctName, imageUrl, className }) {
  const pres = num ? PRESIDENTS_BY_NUM[num] : null;
  const resolvedName = correctName || pres?.correctName || '';
  const resolvedUrl = imageUrl || pres?.imageUrl || '';

  const candidates = [];
  if (num) {
    const padded = String(num).padStart(2, '0');
    candidates.push(`/presidents/${num}.jpg`);
    candidates.push(`/presidents/${num}.png`);
    candidates.push(`/presidents/${num}.jpeg`);
    candidates.push(`/presidents/${num}.webp`);
    if (padded !== String(num)) {
      candidates.push(`/presidents/${padded}.jpg`);
      candidates.push(`/presidents/${padded}.png`);
    }
  }
  if (resolvedName) {
    const encodedName = encodeURIComponent(resolvedName);
    candidates.push(`/presidents/${encodedName}.jpg`);
    candidates.push(`/presidents/${encodedName}.png`);
    const lastWord = resolvedName.split(' ').pop();
    if (lastWord) {
      candidates.push(`/presidents/${encodeURIComponent(lastWord)}.jpg`);
      candidates.push(`/presidents/${encodeURIComponent(lastWord)}.png`);
    }
  }
  if (resolvedUrl) {
    candidates.push(resolvedUrl);
  }

  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
  }, [num, resolvedName, resolvedUrl]);

  const activeSrc = candidates[idx];

  if (!activeSrc) {
    return (
      <div className={`${className} flex flex-col items-center justify-center bg-[#F5F3FA] text-[#845BA6] p-4 text-center select-none`}>
        <User size={56} className="opacity-50 mb-2" />
        <span className="text-sm font-bold">Portrait Loading Error</span>
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt="President Portrait"
      loading="eager"
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setIdx((prev) => prev + 1)}
    />
  );
}

// ==========================================
// 3. PROFILE PORTRAIT AVATARS (7 CHARACTERS)
// ==========================================

const AVATAR_OPTIONS = [
  { id: 'memo-blue', label: 'Blue', bg: '#E6F6FD' },
  { id: 'sunny-orange', label: 'Orange', bg: '#FFF4D6' },
  { id: 'eggy', label: 'Egg', bg: '#F4F8FB' },
  { id: 'explorer', label: 'Student', bg: '#FEECEC' },
  { id: 'gift-box', label: 'Present', bg: '#FFF7D6' },
  { id: 'grass-cube', label: 'Land', bg: '#EFF9E0' },
  { id: 'saturn', label: 'Saturn', bg: '#FFF1DE' }
];

function ProfileAvatar({ avatarId = 'memo-blue', size = 48, className = '' }) {
  const id = AVATAR_OPTIONS.some(a => a.id === avatarId) ? avatarId : 'memo-blue';

  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-2xl overflow-hidden flex items-center justify-center shrink-0 select-none ${className}`}
    >
      {id === 'memo-blue' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#12345B" />
          <path d="M12 72 A38 38 0 0 0 88 64" fill="none" stroke="#9ACA3C" strokeWidth="11" strokeLinecap="round" />
          <polygon points="8,36 28,26 24,48" fill="#FCAF17" />
          <line x1="15" y1="32" x2="18" y2="43" stroke="#276F8B" strokeWidth="4" />
          <polygon points="92,36 72,26 76,48" fill="#FCAF17" />
          <line x1="85" y1="32" x2="82" y2="43" stroke="#276F8B" strokeWidth="4" />
          <circle cx="50" cy="48" r="28" fill="#27AAE1" />
          <ellipse cx="50" cy="24" rx="16" ry="12" fill="#1B8CC4" />
          <path d="M26,48 C26,32 42,32 50,42 C58,32 74,32 74,48 C74,66 63,74 50,74 C37,74 26,66 26,48 Z" fill="#FFE119" />
          <circle cx="38" cy="52" r="9" fill="#FFFFFF" stroke="#1B5E8A" strokeWidth="1.5" />
          <circle cx="40" cy="52" r="5" fill="#1B8CC4" />
          <circle cx="40" cy="52" r="2.5" fill="#0B2540" />
          <circle cx="37" cy="49" r="2" fill="#FFFFFF" />
          <circle cx="62" cy="52" r="9" fill="#FFFFFF" stroke="#1B5E8A" strokeWidth="1.5" />
          <circle cx="60" cy="52" r="5" fill="#1B8CC4" />
          <circle cx="60" cy="52" r="2.5" fill="#0B2540" />
          <circle cx="57" cy="49" r="2" fill="#FFFFFF" />
          <ellipse cx="30" cy="62" rx="5" ry="3.5" fill="#FF8C1A" opacity="0.85" />
          <ellipse cx="70" cy="62" rx="5" ry="3.5" fill="#FF8C1A" opacity="0.85" />
          <path d="M44 63 Q50 68 56 63" fill="none" stroke="#8C4A00" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}

      {id === 'sunny-orange' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#FFF4D6" />
          <path d="M50,10 C75,10 82,34 80,55 C78,76 66,88 50,88 C34,88 22,76 20,55 C18,35 30,26 36,20 C26,18 28,8 50,10 Z" fill="#FF9900" />
          <polygon points="24,38 30,26 38,34" fill="#FFAA00" />
          <polygon points="76,38 70,26 62,34" fill="#FFAA00" />
          <path d="M26,56 C26,38 42,38 50,48 C58,38 74,38 74,56 C74,73 63,82 50,82 C37,82 26,73 26,56 Z" fill="#FFE633" />
          <path d="M34 57 Q40 50 45 57" fill="none" stroke="#6B3400" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M55 57 Q60 50 66 57" fill="none" stroke="#6B3400" strokeWidth="3.2" strokeLinecap="round" />
          <ellipse cx="50" cy="61" rx="3" ry="2" fill="#6B3400" />
          <path d="M39 66 Q50 80 61 66 Z" fill="#8A2B00" />
          <path d="M44 73 Q50 78 56 73 Z" fill="#FF6B4A" />
          <ellipse cx="32" cy="65" rx="5" ry="3.5" fill="#FF8C1A" opacity="0.85" />
          <ellipse cx="68" cy="65" rx="5" ry="3.5" fill="#FF8C1A" opacity="0.85" />
        </svg>
      )}

      {id === 'eggy' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#EAF7FD" />
          <ellipse cx="50" cy="90" rx="22" ry="5" fill="#27AAE1" />
          <path d="M50,14 C72,14 80,45 78,66 C76,82 65,88 50,88 C35,88 24,82 22,66 C20,45 28,14 50,14 Z" fill="#FFF3E0" stroke="#1E1812" strokeWidth="4" />
          <ellipse cx="40" cy="28" rx="6" ry="3" transform="rotate(-30 40 28)" fill="#FFFFFF" />
          <circle cx="39" cy="52" r="8" fill="#FFFFFF" stroke="#1E1812" strokeWidth="3" />
          <circle cx="40" cy="53" r="5" fill="#1E1812" />
          <circle cx="42" cy="50" r="2" fill="#FFFFFF" />
          <circle cx="61" cy="52" r="8" fill="#FFFFFF" stroke="#1E1812" strokeWidth="3" />
          <circle cx="60" cy="53" r="5" fill="#1E1812" />
          <circle cx="62" cy="50" r="2" fill="#FFFFFF" />
          <ellipse cx="30" cy="63" rx="5" ry="3.5" fill="#F6A294" />
          <ellipse cx="70" cy="63" rx="5" ry="3.5" fill="#F6A294" />
          <path d="M42 63 Q50 75 58 63 Z" fill="#1E1812" />
          <path d="M46 69 Q50 73 54 69 Z" fill="#E97A6B" />
        </svg>
      )}

      {id === 'explorer' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#FEECEC" />
          <path d="M22,96 C22,74 34,68 50,68 C66,68 78,74 78,96 Z" fill="#E63B2E" stroke="#1E1812" strokeWidth="4" />
          <path d="M36,70 Q50,82 64,70" fill="none" stroke="#1E1812" strokeWidth="3" />
          <circle cx="50" cy="44" r="28" fill="#6E3B1D" stroke="#1E1812" strokeWidth="4" />
          <circle cx="50" cy="49" r="22" fill="#FBBF84" stroke="#1E1812" strokeWidth="3.5" />
          <path d="M26,44 C28,24 68,20 74,44 C64,34 40,34 26,44 Z" fill="#6E3B1D" stroke="#1E1812" strokeWidth="3" />
          <circle cx="41" cy="50" r="5.5" fill="#FFFFFF" stroke="#1E1812" strokeWidth="2.5" />
          <circle cx="42" cy="50" r="3.2" fill="#1E1812" />
          <circle cx="43" cy="48.5" r="1.2" fill="#FFFFFF" />
          <circle cx="59" cy="50" r="5.5" fill="#FFFFFF" stroke="#1E1812" strokeWidth="2.5" />
          <circle cx="58" cy="50" r="3.2" fill="#1E1812" />
          <circle cx="59" cy="48.5" r="1.2" fill="#FFFFFF" />
          <path d="M43 60 Q50 66 57 60" fill="none" stroke="#1E1812" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}

      {id === 'gift-box' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#FFF7D6" />
          <ellipse cx="38" cy="24" rx="14" ry="9" transform="rotate(-20 38 24)" fill="#E63229" stroke="#1E1812" strokeWidth="3.5" />
          <ellipse cx="62" cy="24" rx="14" ry="9" transform="rotate(20 62 24)" fill="#E63229" stroke="#1E1812" strokeWidth="3.5" />
          <circle cx="50" cy="27" r="6" fill="#E63229" stroke="#1E1812" strokeWidth="3" />
          <rect x="20" y="34" width="60" height="52" rx="6" fill="#FCAF17" stroke="#1E1812" strokeWidth="4" />
          <rect x="16" y="32" width="68" height="14" rx="4" fill="#FFD13B" stroke="#1E1812" strokeWidth="4" />
          <rect x="44" y="32" width="12" height="54" fill="#E63229" stroke="#1E1812" strokeWidth="3" />
          <circle cx="37" cy="58" r="7" fill="#FFFFFF" stroke="#1E1812" strokeWidth="3" />
          <circle cx="38" cy="58" r="3.8" fill="#1E1812" />
          <circle cx="63" cy="58" r="7" fill="#FFFFFF" stroke="#1E1812" strokeWidth="3" />
          <circle cx="62" cy="58" r="3.8" fill="#1E1812" />
          <path d="M42 71 Q50 81 58 71 Z" fill="#1E1812" />
        </svg>
      )}

      {id === 'grass-cube' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#EFF9E0" />
          <rect x="18" y="24" width="64" height="62" rx="8" fill="#9A5B2C" stroke="#1E1812" strokeWidth="4" />
          <path d="M18,32 C18,24 22,20 30,20 L70,20 C78,20 82,24 82,32 L82,42 Q74,50 66,42 Q58,50 50,42 Q42,50 34,42 Q26,50 18,42 Z" fill="#9ACA3C" stroke="#1E1812" strokeWidth="4" />
          <circle cx="39" cy="58" r="7.5" fill="#FFFFFF" stroke="#1E1812" strokeWidth="3" />
          <circle cx="40" cy="58" r="4.2" fill="#1E1812" />
          <circle cx="61" cy="58" r="7.5" fill="#FFFFFF" stroke="#1E1812" strokeWidth="3" />
          <circle cx="60" cy="58" r="4.2" fill="#1E1812" />
          <path d="M42 71 Q50 81 58 71 Z" fill="#1E1812" />
          <path d="M46 76 Q50 80 54 76 Z" fill="#F07A65" />
        </svg>
      )}

      {id === 'saturn' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#FFF1DE" />
          <ellipse cx="50" cy="54" rx="44" ry="14" fill="none" stroke="#C96A2B" strokeWidth="8" />
          <circle cx="50" cy="50" r="28" fill="#F9BE62" stroke="#1E1812" strokeWidth="4" />
          <path d="M8,54 A42,14 0 0,0 92,54" fill="none" stroke="#D97430" strokeWidth="9" strokeLinecap="round" />
          <path d="M8,54 A42,14 0 0,0 92,54" fill="none" stroke="#1E1812" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="40" cy="43" r="6.5" fill="#FFFFFF" stroke="#1E1812" strokeWidth="2.8" />
          <circle cx="41" cy="43" r="3.5" fill="#1E1812" />
          <circle cx="60" cy="43" r="6.5" fill="#FFFFFF" stroke="#1E1812" strokeWidth="2.8" />
          <circle cx="59" cy="43" r="3.5" fill="#1E1812" />
          <path d="M43 53 Q50 61 57 53 Z" fill="#1E1812" />
        </svg>
      )}
    </div>
  );
}

// ==========================================
// 4. ARCADE PROFILE HOOK & OVERLAY
// ==========================================

const PROFILE_STORAGE_KEY = 'memoquiz_arcade_profile_v2';

function useProfile() {
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          displayName: parsed.displayName || 'Student',
          totalScore: Number(parsed.totalScore) || 0,
          streak: Number(parsed.streak) || 0,
          track: parsed.track || null,
          avatarId: parsed.avatarId || 'memo-blue'
        };
      }
    } catch (e) {
      // ignore storage errors
    }
    return null;
  });

  const saveProfile = useCallback((updater) => {
    setProfile((prev) => {
      const nextState = typeof updater === 'function' ? updater(prev) : updater;
      try {
        if (nextState) {
          localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextState));
        } else {
          localStorage.removeItem(PROFILE_STORAGE_KEY);
        }
      } catch (e) {
        // ignore storage errors
      }
      return nextState;
    });
  }, []);

  const createProfile = useCallback((displayName) => {
    const clean = displayName.trim();
    if (!clean) return;
    saveProfile({
      displayName: clean,
      totalScore: 0,
      streak: 0,
      track: null,
      avatarId: 'memo-blue'
    });
  }, [saveProfile]);

  const addPoints = useCallback((points) => {
    const pts = Math.max(0, Math.round(Number(points) || 0));
    if (pts <= 0) return;
    saveProfile((prev) => (prev ? { ...prev, totalScore: (prev.totalScore || 0) + pts } : prev));
  }, [saveProfile]);

  const updateStreak = useCallback((newStreak) => {
    saveProfile((prev) => (prev ? { ...prev, streak: Math.max(0, Number(newStreak) || 0) } : prev));
  }, [saveProfile]);

  const updateDisplayName = useCallback((newName) => {
    const clean = newName.trim();
    if (!clean) return;
    saveProfile((prev) => (prev ? { ...prev, displayName: clean } : prev));
  }, [saveProfile]);

  const updateAvatar = useCallback((avatarId) => {
    saveProfile((prev) => (prev ? { ...prev, avatarId } : prev));
  }, [saveProfile]);

  const setTrack = useCallback((track) => {
    saveProfile((prev) => (prev ? { ...prev, track } : prev));
  }, [saveProfile]);

  const resetProfile = useCallback(() => {
    saveProfile(null);
  }, [saveProfile]);

  return {
    profile,
    createProfile,
    addPoints,
    updateStreak,
    updateDisplayName,
    updateAvatar,
    setTrack,
    resetProfile
  };
}

function ArcadeProfileOverlay({
  profile,
  isOpen,
  onClose,
  onSaveName,
  onSelectAvatar,
  onReset,
  onOpenJoinLive
}) {
  const [nameInput, setNameInput] = useState(profile?.displayName || '');
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);

  useEffect(() => {
    setNameInput(profile?.displayName || '');
    setShowAvatarPicker(false);
  }, [profile, isOpen]);

  if (profile && !isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    onSaveName(nameInput.trim());
    if (onClose) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#3B2667]/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border-4 border-[#27AAE1]/40 max-w-md w-full p-6 md:p-8 relative animate-fade-in">
        {profile && onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-[#583F99] p-1 rounded-full transition-colors"
            aria-label="Close profile"
          >
            <X size={26} />
          </button>
        )}

        <div className="flex flex-col items-center text-center">
          {profile ? (
            <button
              type="button"
              onClick={() => setShowAvatarPicker((v) => !v)}
              className="relative group mb-3 focus:outline-none"
              title="Click to change profile picture"
            >
              <ProfileAvatar
                avatarId={profile.avatarId}
                size={84}
                className="border-4 border-[#27AAE1] shadow-md group-hover:scale-105 transition-transform"
              />
              <span className="absolute -bottom-1 -right-1 bg-[#FCAF17] text-[#3B2667] p-1.5 rounded-full shadow border-2 border-white">
                <Edit3 size={14} />
              </span>
            </button>
          ) : (
            <ProfileAvatar
              avatarId="memo-blue"
              size={84}
              className="border-4 border-[#27AAE1] shadow-md mb-3"
            />
          )}

          <h2 className="text-3xl font-extrabold text-[#583F99] mb-1">
            {profile ? 'Profile' : 'Welcome to MemoQuiz'}
          </h2>
          <p className="text-[#845BA6] text-base mb-4">
            {profile
              ? 'Click your profile picture to change it, or update your name!'
              : 'Enter your display name to start practicing!'}
          </p>

          {profile && showAvatarPicker && (
            <div className="w-full bg-[#F8F6FC] border-2 border-[#845BA6]/25 rounded-2xl p-3 mb-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#583F99] mb-2">
                Choose Profile Picture
              </div>
              <div className="grid grid-cols-4 gap-2 justify-items-center">
                {AVATAR_OPTIONS.map((opt) => {
                  const selected = (profile.avatarId || 'memo-blue') === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        onSelectAvatar(opt.id);
                        setShowAvatarPicker(false);
                      }}
                      className={`p-1 rounded-2xl border-2 transition-all ${
                        selected
                          ? 'border-[#9ACA3C] ring-2 ring-[#9ACA3C]/40 scale-105 bg-white'
                          : 'border-transparent hover:border-[#27AAE1]/50'
                      }`}
                    >
                      <ProfileAvatar avatarId={opt.id} size={52} />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {profile && (
            <div className="w-full grid grid-cols-2 gap-3 mb-4">
              <div className="bg-[#FFF9E6] border-2 border-[#FCAF17]/50 rounded-2xl p-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#B87A00]">Total Points</div>
                <div className="text-2xl font-black text-[#583F99]">{profile.totalScore.toLocaleString()}</div>
              </div>
              <div className="bg-[#EEF9FD] border-2 border-[#27AAE1]/40 rounded-2xl p-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#1A7FA8]">Track</div>
                <div className="text-lg font-extrabold text-[#583F99] mt-0.5">
                  {profile.track === 'speed-math'
                    ? 'Speed Math'
                    : profile.track === 'super-memory'
                    ? 'Super Memory'
                    : 'Not Chosen'}
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-3">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Your Display Name..."
              maxLength={22}
              autoFocus
              className="w-full text-center text-2xl font-bold text-[#3B2667] bg-[#F8F6FC] border-2 border-[#845BA6]/40 rounded-2xl py-3 px-4 focus:outline-none focus:border-[#27AAE1]"
            />
            <button
              type="submit"
              disabled={!nameInput.trim()}
              className="w-full bg-[#9ACA3C] hover:bg-[#8BB932] disabled:bg-gray-300 text-white font-bold text-2xl py-3 rounded-2xl border-b-8 border-[#759E25] disabled:border-gray-400 active:border-b-0 active:mt-[8px] transition-all uppercase tracking-wider shadow-md"
            >
              {profile ? 'Save Profile' : 'Start Practice'}
            </button>
          </form>

          {profile && (
            <div className="w-full mt-5 pt-4 border-t-2 border-gray-100 flex flex-col gap-3">
              {onOpenJoinLive && (
                <button
                  type="button"
                  onClick={onOpenJoinLive}
                  className="w-full bg-[#27AAE1] hover:bg-[#1E98CC] text-white font-bold text-xl py-3 rounded-2xl border-b-[6px] border-[#1A7FA8] active:border-b-0 transition-all flex items-center justify-center gap-2.5 shadow-md uppercase tracking-wider"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FCAF17] animate-pulse" />
                  <Radio size={20} />
                  <span>Join Live Quiz</span>
                </button>
              )}

              <button
                type="button"
                onClick={onReset}
                className="w-full text-rose-500 hover:bg-rose-50 font-bold text-sm py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw size={16} /> Reset Profile & Track
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 5. LIVE ROOM ENGINE (CROSS-DEVICE CLOUD RELAY + LOCAL SYNC)
// ==========================================

const MEMORY_ROOMS = {};
const LIVE_CLOUD_RELAY = 'https://ntfy.sh';

function getRoomKey(pin) {
  return `memoquiz_live_room_${pin}`;
}

function getCloudTopic(pin) {
  return `memoquiz_live_v3_${String(pin).trim()}`;
}

function getLocalRoom(pin) {
  if (!pin) return null;
  try {
    const raw = localStorage.getItem(getRoomKey(pin));
    if (raw) {
      const parsed = JSON.parse(raw);
      MEMORY_ROOMS[pin] = parsed;
      return parsed;
    }
  } catch (e) {
    // fallback to memory
  }
  return MEMORY_ROOMS[pin] || null;
}

function setLocalRoom(pin, roomObj) {
  if (!pin) return;
  MEMORY_ROOMS[pin] = roomObj;
  try {
    if (roomObj) {
      localStorage.setItem(getRoomKey(pin), JSON.stringify(roomObj));
    } else {
      localStorage.removeItem(getRoomKey(pin));
    }
  } catch (e) {
    // memory fallback already updated
  }
}

// Build a compact snapshot (< 2KB) so phones/laptops sync fast over HTTPS
function createCompactBroadcast(room) {
  const activeQ = room.questions?.[room.currentIndex] || null;
  return {
    pin: room.pin,
    hostName: room.hostName,
    categoryId: room.categoryId,
    categoryTitle: room.categoryTitle,
    timeLimit: room.timeLimit,
    status: room.status,
    currentIndex: room.currentIndex,
    totalQuestions: room.questions ? room.questions.length : room.totalQuestions || 0,
    phaseEndsAt: room.phaseEndsAt,
    questionStartedAt: room.questionStartedAt,
    currentQuestion: activeQ
      ? {
          id: activeQ.id,
          tier: activeQ.tier,
          inputType: activeQ.inputType,
          prompt: activeQ.prompt,
          presNum: activeQ.presNum || null,
          ordinalNum: activeQ.ordinalNum || null,
          options: activeQ.options || null,
          correctIndex: activeQ.correctIndex ?? null,
          acceptedAnswers: activeQ.acceptedAnswers || null,
          acceptedOrders: activeQ.acceptedOrders || null,
          correctDisplay: activeQ.correctDisplay
        }
      : null,
    players: (room.players || []).map((p) => ({
      userId: p.userId,
      displayName: p.displayName,
      avatarId: p.avatarId,
      score: p.score || 0,
      lastPoints: p.lastPoints || 0,
      lastCorrect: Boolean(p.lastCorrect),
      lastAnsweredIndex: p.lastAnsweredIndex ?? -1,
      isBot: Boolean(p.isBot)
    })),
    updatedAt: Date.now()
  };
}

async function publishCloudEvent(pin, payload) {
  if (!pin) return false;
  try {
    const res = await fetch(`${LIVE_CLOUD_RELAY}/${getCloudTopic(pin)}`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    return res.ok;
  } catch (e) {
    return false;
  }
}

async function fetchCloudMessages(pin, since = '30m') {
  if (!pin) return [];
  try {
    const res = await fetch(`${LIVE_CLOUD_RELAY}/${getCloudTopic(pin)}/json?poll=1&since=${since}`, {
      cache: 'no-store'
    });
    if (!res.ok) return [];
    const text = await res.text();
    if (!text.trim()) return [];
    const messages = [];
    for (const line of text.split('\n')) {
      if (!line.trim()) continue;
      try {
        const envelope = JSON.parse(line);
        if (envelope.event === 'message' && envelope.message) {
          const parsed = JSON.parse(envelope.message);
          messages.push({ id: envelope.id, time: envelope.time, payload: parsed });
        }
      } catch (e) {
        // skip malformed lines
      }
    }
    return messages;
  } catch (e) {
    return [];
  }
}

function buildLiveQuestions(categoryId) {
  if (categoryId === 'presidents-who-knows-most') {
    const pool = [...PRESIDENTS_DATA].sort(() => Math.random() - 0.5).slice(0, 25);
    return pool.map((pres, index) => {
      if (index < 7) {
        const distractors = PRESIDENTS_DATA.filter((p) => p.correctName !== pres.correctName)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
          .map((p) => p.correctName);
        const options = [...distractors, pres.correctName].sort(() => Math.random() - 0.5);
        return {
          id: `live-easy-${index}`,
          tier: 'Easy',
          inputType: 'mc',
          prompt: 'Who is this President?',
          presNum: pres.num,
          imageUrl: pres.imageUrl,
          options,
          correctIndex: options.indexOf(pres.correctName),
          correctDisplay: pres.correctName
        };
      } else if (index < 16) {
        return {
          id: `live-med-${index}`,
          tier: 'Medium',
          inputType: 'type-name',
          prompt: `Who was the ${getOrdinal(pres.num)} President?`,
          presNum: pres.num,
          ordinalNum: pres.num,
          acceptedAnswers: pres.answers,
          correctDisplay: pres.correctName
        };
      } else {
        return {
          id: `live-hard-${index}`,
          tier: 'Hard',
          inputType: 'type-both',
          prompt: 'Identify Order # and Name!',
          presNum: pres.num,
          imageUrl: pres.imageUrl,
          acceptedAnswers: pres.answers,
          acceptedOrders: pres.altOrders || [pres.num],
          correctDisplay: `${getOrdinal(pres.num)} — ${pres.correctName}`
        };
      }
    });
  }

  // Category 2: Presidents: Trivia (15 questions)
  return [...PRESIDENTS_TRIVIA_BANK]
    .sort(() => Math.random() - 0.5)
    .slice(0, 15)
    .map((q, idx) => ({
      id: `trivia-${idx}`,
      tier: 'Trivia',
      inputType: 'mc',
      prompt: q.prompt,
      options: q.options,
      correctIndex: q.correctIndex,
      correctDisplay: q.options[q.correctIndex]
    }));
}

// ==========================================
// 6. ADMIN PORTAL & JOIN LIVE MODALS
// ==========================================

function AdminPortalModal({
  isOpen,
  onClose,
  adminUser,
  onLogin,
  onLogout,
  liveTimeLimit,
  setLiveTimeLimit,
  onOpenHostLive
}) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSignIn = (e) => {
    e.preventDefault();
    const normUser = username.trim().toLowerCase().replace(/\s+/g, '');
    const found = ADMIN_ACCOUNTS.find(
      (acc) => acc.username.toLowerCase().replace(/\s+/g, '') === normUser && acc.password === password.trim()
    );
    if (found) {
      setError('');
      setUsername('');
      setPassword('');
      onLogin(found);
    } else {
      setError('Invalid admin username or password.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#3B2667]/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border-4 border-[#583F99]/30 max-w-md w-full p-6 md:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-[#583F99] p-1 rounded-full"
        >
          <X size={26} />
        </button>

        {!adminUser ? (
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-[#583F99] text-[#FCAF17] flex items-center justify-center shadow-md">
              <Shield size={32} />
            </div>
            <h3 className="text-3xl font-extrabold text-[#583F99] mb-1">Admin Sign In</h3>
            <p className="text-[#845BA6] text-base mb-5">
              Authorized staff only. Sign in to host live quizzes and manage rooms.
            </p>
            <form onSubmit={handleSignIn} className="flex flex-col gap-3">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username (e.g. Mr.Moon)"
                className="w-full text-center text-lg font-bold text-[#3B2667] bg-[#F8F6FC] border-2 border-[#845BA6]/40 rounded-2xl py-3 px-4 focus:outline-none focus:border-[#27AAE1]"
                autoFocus
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full text-center text-lg font-bold text-[#3B2667] bg-[#F8F6FC] border-2 border-[#845BA6]/40 rounded-2xl py-3 px-4 focus:outline-none focus:border-[#27AAE1]"
              />
              {error && <div className="text-rose-500 font-bold text-sm">{error}</div>}
              <button
                type="submit"
                className="w-full bg-[#583F99] hover:bg-[#4B3485] text-white font-bold text-xl py-3.5 rounded-2xl border-b-[6px] border-[#3B2667] active:border-b-0 transition-all uppercase tracking-wider mt-1"
              >
                Sign In
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-[#583F99]/10 text-[#583F99] px-4 py-1.5 rounded-full font-bold text-sm mb-3">
              <Shield size={16} /> {adminUser.displayName} • {adminUser.role}
            </div>
            <h3 className="text-3xl font-extrabold text-[#583F99] mb-5">Admin Hub</h3>

            <button
              onClick={onOpenHostLive}
              className="w-full bg-[#FCAF17] hover:bg-[#F5A300] text-[#3B2667] font-bold text-2xl py-4 rounded-2xl border-b-8 border-[#C98500] active:border-b-0 transition-all flex items-center justify-center gap-2.5 shadow-lg mb-5 uppercase tracking-wider"
            >
              <Trophy size={24} /> Host Live Quiz
            </button>

            <div className="bg-[#F8F6FC] border-2 border-[#845BA6]/25 rounded-2xl p-4 mb-5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#583F99] mb-2">
                Live Question Timer
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[10, 15, 20].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setLiveTimeLimit(sec)}
                    className={`py-2 rounded-xl font-extrabold text-lg transition-all ${
                      liveTimeLimit === sec
                        ? 'bg-[#27AAE1] text-white shadow'
                        : 'bg-white text-[#583F99] border border-[#845BA6]/30 hover:bg-[#EEF9FD]'
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={onLogout}
              className="w-full text-rose-500 hover:bg-rose-50 font-bold text-base py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <LogOut size={18} /> Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function JoinLiveModal({ isOpen, onClose, onJoinPin }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setError('');
      setIsConnecting(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const clean = pin.trim();
    if (clean.length < 6) {
      setError('Enter the 6-digit Quiz PIN.');
      return;
    }

    setError('');
    setIsConnecting(true);

    // 1. Check same-browser local storage first
    const localRoom = getLocalRoom(clean);
    if (localRoom) {
      setIsConnecting(false);
      onJoinPin(clean, localRoom);
      return;
    }

    // 2. Check cross-device live cloud relay
    const messages = await fetchCloudMessages(clean, '30m');
    let latestState = null;
    for (const msg of messages) {
      if (msg.payload?.type === 'state' && msg.payload.room) {
        latestState = msg.payload.room;
      }
    }

    setIsConnecting(false);

    if (!latestState) {
      setError('Quiz PIN not found. Make sure the Host has opened the lobby and check the 6 digits!');
      return;
    }

    onJoinPin(clean, latestState);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#3B2667]/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border-4 border-[#27AAE1]/40 max-w-md w-full p-6 md:p-8 relative text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-[#583F99] p-1 rounded-full"
        >
          <X size={26} />
        </button>
        <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-[#27AAE1] text-white flex items-center justify-center shadow-md">
          <Radio size={32} />
        </div>
        <h3 className="text-3xl font-extrabold text-[#583F99] mb-1">Join Live Quiz</h3>
        <p className="text-[#845BA6] text-base mb-5">Enter the 6-digit Quiz PIN shown on the Host screen!</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
            placeholder="000000"
            className="w-full text-center text-4xl font-black tracking-[0.25em] text-[#583F99] bg-[#F8F6FC] border-2 border-[#27AAE1]/50 rounded-2xl py-4 focus:outline-none focus:border-[#27AAE1]"
            autoFocus
            disabled={isConnecting}
          />
          {error && <div className="text-rose-500 font-bold text-sm">{error}</div>}
          <button
            type="submit"
            disabled={isConnecting}
            className="w-full bg-[#9ACA3C] hover:bg-[#8BB932] disabled:bg-gray-300 text-white font-bold text-2xl py-3.5 rounded-2xl border-b-8 border-[#759E25] disabled:border-gray-400 active:border-b-0 transition-all uppercase tracking-wider mt-1"
          >
            {isConnecting ? 'Connecting...' : 'Join Now'}
          </button>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// 7. MAIN APPLICATION
// ==========================================

export default function App() {
  const {
    profile,
    createProfile,
    addPoints,
    updateStreak,
    updateDisplayName,
    updateAvatar,
    setTrack,
    resetProfile
  } = useProfile();

  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [liveTimeLimit, setLiveTimeLimit] = useState(10);

  // Navigation Route
  const [route, setRoute] = useState('home');

  // Solo Practice/Quiz State
  const [quizConfig, setQuizConfig] = useState({ type: null, mode: null, total: 0, noPoints: false });
  const [score, setScore] = useState(0);
  const [displayScore, setDisplayScore] = useState(0);
  const [scoreBump, setScoreBump] = useState(false);

  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [availableQuestions, setAvailableQuestions] = useState([]);
  const [currentOptions, setCurrentOptions] = useState([]);
  const [totalQuestionsCount, setTotalQuestionsCount] = useState(0);

  const [inputValue, setInputValue] = useState('');
  const [inputOrder, setInputOrder] = useState('');
  const [wrongTries, setWrongTries] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [hintPopup, setHintPopup] = useState(null);

  const [streak, setStreak] = useState(0);
  const [highestStreak, setHighestStreak] = useState(0);
  const [mistakes, setMistakes] = useState([]);
  const [correctCount, setCorrectCount] = useState(0);

  const [floatingPoint, setFloatingPoint] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const [totalTime, setTotalTime] = useState(0);
  const [pegTestSecondsLeft, setPegTestSecondsLeft] = useState(300);
  const [flashState, setFlashState] = useState(null);
  const [revealStep, setRevealStep] = useState(0);

  // Live Multiplayer State
  const [localUserId] = useState(() => `student_${Math.random().toString(36).slice(2, 9)}`);
  const [roomPin, setRoomPin] = useState(null);
  const [roomData, setRoomData] = useState(null);
  const [liveCountdown, setLiveCountdown] = useState(0);
  const [liveTypeName, setLiveTypeName] = useState('');
  const [liveTypeOrder, setLiveTypeOrder] = useState('');
  const [cloudConnected, setCloudConnected] = useState(false);
  const [studentAnsweredIdx, setStudentAnsweredIdx] = useState(-1);

  const roomDataRef = useRef(null);
  const processedEventIdsRef = useRef(new Set());
  const inputRef = useRef(null);
  const orderRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    roomDataRef.current = roomData;
  }, [roomData]);

  // Restore playful MemoQuiz font globally across all screens
  useEffect(() => {
    const linkId = 'memoquiz-google-font';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Bubblegum+Sans&family=Fredoka:wght@400;600;700&display=swap';
      document.head.appendChild(link);
    }
    const styleId = 'memoquiz-font-style';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        body, .font-sans, button, input {
          font-family: 'Bubblegum Sans', 'Fredoka', cursive, sans-serif !important;
          letter-spacing: 0.015em;
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  // Preload PEG and President images in background
  useEffect(() => {
    PEG_DATA.forEach((p) => {
      if (p.image) preloadImageUrl(p.image);
    });
    PRESIDENTS_DATA.slice(0, 12).forEach((p) => preloadImageUrl(p.imageUrl));
  }, []);

  // Preload next 5 questions in queue
  useEffect(() => {
    availableQuestions.slice(0, 5).forEach((q) => {
      if (q?.image) preloadImageUrl(q.image);
      if (q?.imageUrl) preloadImageUrl(q.imageUrl);
    });
  }, [availableQuestions]);

  // Auto-route to bound track on load if on home
  useEffect(() => {
    if (profile?.track && route === 'home') {
      setRoute(profile.track === 'speed-math' ? 'speed-math-menu' : 'super-memory-menu');
    }
  }, [profile, route]);

  // Smooth rolling score animation
  useEffect(() => {
    if (displayScore === score) return;
    let frameId;
    const startVal = displayScore;
    const diff = score - startVal;
    const duration = 380;
    const startTs = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTs) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(startVal + diff * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [score]);

  // PEG Test 5-Minute Countdown Timer
  useEffect(() => {
    if (route !== 'active-quiz' || quizConfig.type !== 'peg' || quizConfig.mode !== 'test') return;
    const interval = setInterval(() => {
      setPegTestSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTotalTime(300);
          setRoute('end');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [route, quizConfig]);

  // Breakdown reveal step animation
  useEffect(() => {
    if (route === 'end') {
      setRevealStep(0);
      let step = 0;
      const interval = setInterval(() => {
        step++;
        setRevealStep(step);
        if (step >= 5) clearInterval(interval);
      }, 450);
      return () => clearInterval(interval);
    }
  }, [route]);

  // Helper for Host to save locally AND broadcast to all connected phones/laptops
  const broadcastHostRoom = useCallback((pin, nextRoom) => {
    setLocalRoom(pin, nextRoom);
    setRoomData(nextRoom);
    roomDataRef.current = nextRoom;
    publishCloudEvent(pin, {
      type: 'state',
      room: createCompactBroadcast(nextRoom)
    }).then((ok) => {
      if (ok) setCloudConnected(true);
    });
  }, []);

  // HOST: Poll for incoming Student Joins & Answers from phones/laptops + same-browser tabs
  useEffect(() => {
    if (!roomPin || route !== 'live-host') return;
    let cancelled = false;

    const pollHostEvents = async () => {
      const current = roomDataRef.current;
      if (!current || cancelled) return;

      const messages = await fetchCloudMessages(roomPin, '30m');
      if (cancelled || messages.length === 0) return;

      let changed = false;
      let nextPlayers = [...(current.players || [])];

      for (const msg of messages) {
        if (processedEventIdsRef.current.has(msg.id)) continue;
        const p = msg.payload;
        if (!p || p.type === 'state') {
          processedEventIdsRef.current.add(msg.id);
          continue;
        }

        if (p.type === 'join' && p.player?.userId) {
          processedEventIdsRef.current.add(msg.id);
          const exists = nextPlayers.some((pl) => pl.userId === p.player.userId);
          if (!exists) {
            nextPlayers.push({
              userId: p.player.userId,
              displayName: p.player.displayName || 'Student',
              avatarId: p.player.avatarId || 'memo-blue',
              score: 0,
              lastPoints: 0,
              lastCorrect: false,
              lastAnsweredIndex: -1,
              isBot: false
            });
            changed = true;
          }
        } else if (p.type === 'answer' && p.userId) {
          processedEventIdsRef.current.add(msg.id);
          const idx = nextPlayers.findIndex((pl) => pl.userId === p.userId);
          if (idx === -1) {
            nextPlayers.push({
              userId: p.userId,
              displayName: p.displayName || 'Student',
              avatarId: p.avatarId || 'memo-blue',
              score: p.earned || 0,
              lastPoints: p.earned || 0,
              lastCorrect: Boolean(p.isCorrect),
              lastAnsweredIndex: p.questionIndex,
              isBot: false
            });
            changed = true;
          } else if (nextPlayers[idx].lastAnsweredIndex !== p.questionIndex) {
            nextPlayers[idx] = {
              ...nextPlayers[idx],
              score: (nextPlayers[idx].score || 0) + (p.earned || 0),
              lastPoints: p.earned || 0,
              lastCorrect: Boolean(p.isCorrect),
              lastAnsweredIndex: p.questionIndex
            };
            changed = true;
          }
        }
      }

      if (changed && !cancelled) {
        const updated = { ...roomDataRef.current, players: nextPlayers };
        broadcastHostRoom(roomPin, updated);
      }
    };

    pollHostEvents();
    const interval = setInterval(pollHostEvents, 1200);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [roomPin, route, broadcastHostRoom]);

  // STUDENT: Poll for Host state updates from cloud relay + localStorage
  useEffect(() => {
    if (!roomPin || route !== 'live-student') return;
    let cancelled = false;

    const pollStudentState = async () => {
      // Check localStorage first (instant for same-browser tabs)
      const local = getLocalRoom(roomPin);
      if (local && !cancelled) {
        setRoomData((prev) => {
          if (!prev || (local.updatedAt || 0) >= (prev.updatedAt || 0)) return local;
          return prev;
        });
      }

      // Also check cloud relay (for phones/laptops on separate devices)
      const messages = await fetchCloudMessages(roomPin, '30m');
      if (cancelled || messages.length === 0) return;

      let latestState = null;
      for (const msg of messages) {
        if (msg.payload?.type === 'state' && msg.payload.room) {
          latestState = msg.payload.room;
        }
      }

      if (latestState && !cancelled) {
        setRoomData((prev) => {
          if (!prev || (latestState.updatedAt || 0) >= (prev.updatedAt || 0)) {
            return latestState;
          }
          return prev;
        });
      }
    };

    pollStudentState();
    const interval = setInterval(pollStudentState, 1100);
    const onStorage = () => {
      const local = getLocalRoom(roomPin);
      if (local) setRoomData(local);
    };
    window.addEventListener('storage', onStorage);
    return () => {
      cancelled = true;
      clearInterval(interval);
      window.removeEventListener('storage', onStorage);
    };
  }, [roomPin, route]);

  // Live Quiz Timer & Phase Progression (Host drives transitions)
  useEffect(() => {
    if (!roomData || (route !== 'live-host' && route !== 'live-student')) return;
    if (roomData.status !== 'intro' && roomData.status !== 'question') {
      setLiveCountdown(0);
      return;
    }

    const tick = () => {
      const current = roomDataRef.current;
      if (!current) return;
      const remaining = Math.max(0, Math.ceil((current.phaseEndsAt - Date.now()) / 1000));
      setLiveCountdown(remaining);

      if (route === 'live-host' && Date.now() >= current.phaseEndsAt) {
        if (current.status === 'intro') {
          const updated = {
            ...current,
            status: 'question',
            questionStartedAt: Date.now(),
            phaseEndsAt: Date.now() + (current.timeLimit || 10) * 1000
          };
          broadcastHostRoom(roomPin, updated);
        } else if (current.status === 'question') {
          const updatedPlayers = (current.players || []).map((pl) => {
            if (!pl.isBot || pl.lastAnsweredIndex === current.currentIndex) return pl;
            const botCorrect = Math.random() < 0.72;
            const botTime = 1.2 + Math.random() * 7.5;
            const earned = botCorrect ? calculateQuestionPoints(botTime, 0) : 0;
            return {
              ...pl,
              score: (pl.score || 0) + earned,
              lastPoints: earned,
              lastCorrect: botCorrect,
              lastAnsweredIndex: current.currentIndex
            };
          });
          const updated = {
            ...current,
            status: 'reveal',
            players: updatedPlayers
          };
          broadcastHostRoom(roomPin, updated);
        }
      }
    };

    tick();
    const timer = setInterval(tick, 250);
    return () => clearInterval(timer);
  }, [roomData?.status, roomData?.currentIndex, route, roomPin, broadcastHostRoom]);

  // Clear student typed inputs when moving to a new live question
  useEffect(() => {
    setLiveTypeName('');
    setLiveTypeOrder('');
  }, [roomData?.currentIndex]);

  // ==========================================
  // 8. SOLO QUIZ INITIALIZATION & HANDLERS
  // ==========================================

  const generatePresidentOptions = (correctQ) => {
    const others = PRESIDENTS_DATA.filter((p) => p.correctName !== correctQ.correctName)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((p) => p.correctName);
    setCurrentOptions([...others, correctQ.correctName].sort(() => Math.random() - 0.5));
  };

  const initSoloQuiz = (type, mode, extra = null) => {
    setScore(0);
    setDisplayScore(0);
    setStreak(0);
    setHighestStreak(0);
    setMistakes([]);
    setCorrectCount(0);
    setWrongTries(0);
    setHintPopup(null);
    setInputValue('');
    setInputOrder('');
    setFlashState(null);
    setFloatingPoint(null);
    setStartTime(Date.now());
    setQuestionStartTime(Date.now());

    let shuffled = [];
    let noPoints = false;

    if (type === 'peg') {
      if (mode === 'test') {
        shuffled = [...PEG_DATA].sort(() => Math.random() - 0.5);
        setPegTestSecondsLeft(300);
      } else {
        shuffled = [...PEG_DATA].sort(() => Math.random() - 0.5).slice(0, 25);
      }
    } else if (type === 'presidents') {
      const total = mode === 'easy' ? 10 : mode === 'medium' ? 20 : 30;
      shuffled = [...PRESIDENTS_DATA].sort(() => Math.random() - 0.5).slice(0, total);
    } else if (type === 'human-calendar') {
      noPoints = true;
      if (mode === 'centuries') {
        shuffled = [...HC_CENTURIES].sort(() => Math.random() - 0.5);
      } else if (mode === 'months') {
        shuffled = [...HC_MONTHS].sort(() => Math.random() - 0.5);
      } else if (mode === 'days') {
        shuffled = Array.from({ length: 31 }, (_, i) => ({
          day: i + 1,
          code: (i + 1) % 7
        })).sort(() => Math.random() - 0.5);
      } else if (mode === 'years') {
        const [minY, maxY] = extra || [1, 25];
        shuffled = HC_YEARS.filter((y) => y.num >= minY && y.num <= maxY).sort(() => Math.random() - 0.5);
      }
    }

    setQuizConfig({ type, mode, extra, total: shuffled.length, noPoints });
    setTotalQuestionsCount(shuffled.length);
    setAvailableQuestions(shuffled);
    setCurrentQuestion(shuffled[0]);
    setRoute('active-quiz');

    if (type === 'presidents' && mode === 'easy' && shuffled[0]) {
      generatePresidentOptions(shuffled[0]);
    }
  };

  const handleEndEarly = () => {
    setTotalTime(Math.floor((Date.now() - (startTime || Date.now())) / 1000));
    setRoute('end');
  };

  const pickNextQuestion = (remaining) => {
    if (remaining.length <= 1) {
      handleEndEarly();
      return;
    }
    const nextList = remaining.slice(1);
    setAvailableQuestions(nextList);
    setCurrentQuestion(nextList[0]);
    setInputValue('');
    setInputOrder('');
    setWrongTries(0);
    setHintPopup(null);
    setQuestionStartTime(Date.now());

    if (quizConfig.type === 'presidents' && quizConfig.mode === 'easy') {
      generatePresidentOptions(nextList[0]);
    } else {
      setTimeout(() => {
        if (quizConfig.type === 'presidents' && quizConfig.mode === 'hard') {
          orderRef.current?.focus();
        } else {
          inputRef.current?.focus();
        }
      }, 40);
    }
  };

  const awardCorrectPoints = () => {
    const elapsedSec = (Date.now() - questionStartTime) / 1000;
    const earned = calculateQuestionPoints(elapsedSec, wrongTries);

    setCorrectCount((c) => c + 1);
    const nextStreak = streak + 1;
    setStreak(nextStreak);
    if (nextStreak > highestStreak) setHighestStreak(nextStreak);
    updateStreak(nextStreak);

    setScore((s) => s + earned);
    addPoints(earned);

    setScoreBump(true);
    setTimeout(() => setScoreBump(false), 320);
    setFloatingPoint({ id: Date.now(), text: `+${earned} pts` });
  };

  const handlePegSubmit = (e) => {
    e.preventDefault();
    if (!currentQuestion || inputValue.trim() === '' || flashState) return;

    const guess = parseInt(inputValue.trim(), 10);
    const isCorrect = guess === currentQuestion.num;

    if (isCorrect) {
      awardCorrectPoints();
      setFlashState('correct');
      setTimeout(() => {
        setFlashState(null);
        pickNextQuestion(availableQuestions);
      }, 280);
    } else {
      setFlashState('wrong');
      setStreak(0);
      updateStreak(0);
      setWrongTries((w) => w + 1);

      setMistakes((prev) => {
        if (prev.some((m) => m.type === 'peg' && m.correct === currentQuestion.num && m.guessed === guess)) {
          return prev;
        }
        return [
          ...prev,
          {
            type: 'peg',
            word: currentQuestion.word,
            emoji: currentQuestion.emoji,
            correct: currentQuestion.num,
            guessed: isNaN(guess) ? 'Blank' : guess
          }
        ];
      });

      if (quizConfig.mode === 'test') {
        setTimeout(() => {
          setFlashState(null);
          pickNextQuestion(availableQuestions);
        }, 280);
      } else {
        setTimeout(() => {
          setFlashState(null);
          setInputValue('');
          inputRef.current?.focus();
        }, 280);
      }
    }
  };

  const handlePresidentsEasySubmit = (guessName) => {
    if (flashState || !currentQuestion) return;
    const isCorrect = guessName === currentQuestion.correctName;

    if (isCorrect) {
      awardCorrectPoints();
      setFlashState('correct');
      setTimeout(() => {
        setFlashState(null);
        pickNextQuestion(availableQuestions);
      }, 320);
    } else {
      setStreak(0);
      updateStreak(0);
      setWrongTries((w) => w + 1);
      setFlashState('wrong');
      setMistakes((prev) => [
        ...prev,
        {
          type: 'president',
          num: currentQuestion.num,
          correctName: currentQuestion.correctName,
          guessed: guessName
        }
      ]);
      setTimeout(() => {
        setFlashState(null);
        pickNextQuestion(availableQuestions);
      }, 360);
    }
  };

  const handlePresidentsMediumSubmit = (e) => {
    e.preventDefault();
    if (!currentQuestion || inputValue.trim() === '' || flashState) return;

    const guess = inputValue.trim().toLowerCase();
    const isCorrect = currentQuestion.answers.some((ans) => ans.toLowerCase() === guess);

    if (isCorrect) {
      awardCorrectPoints();
      setFlashState('correct');
    } else {
      setStreak(0);
      updateStreak(0);
      setFlashState('wrong');
      setMistakes((prev) => [
        ...prev,
        {
          type: 'president',
          num: currentQuestion.num,
          correctName: currentQuestion.correctName,
          guessed: inputValue.trim()
        }
      ]);
    }
    setTimeout(() => {
      setFlashState(null);
      pickNextQuestion(availableQuestions);
    }, 320);
  };

  const handlePresidentsHardSubmit = (e) => {
    e.preventDefault();
    if (!currentQuestion || inputValue.trim() === '' || inputOrder.trim() === '' || flashState) return;

    const guessName = inputValue.trim().toLowerCase();
    const guessOrder = parseInt(inputOrder.trim(), 10);

    const isNameCorrect = currentQuestion.answers.some((ans) => ans.toLowerCase() === guessName);
    const validOrders = currentQuestion.altOrders || [currentQuestion.num];
    const isOrderCorrect = validOrders.includes(guessOrder);

    if (isNameCorrect && isOrderCorrect) {
      awardCorrectPoints();
      setFlashState('correct');
    } else {
      setStreak(0);
      updateStreak(0);
      setFlashState('wrong');
      setMistakes((prev) => [
        ...prev,
        {
          type: 'president',
          num: currentQuestion.num,
          correctName: currentQuestion.correctName,
          guessed: `${isNaN(guessOrder) ? '?' : guessOrder} - ${inputValue.trim()}`
        }
      ]);
    }
    setTimeout(() => {
      setFlashState(null);
      pickNextQuestion(availableQuestions);
    }, 360);
  };

  const handleHumanCalendarSubmit = (e) => {
    e.preventDefault();
    if (!currentQuestion || inputValue.trim() === '' || flashState) return;

    const raw = inputValue.trim();
    let isCorrect = false;
    let label = '';
    let expected = '';

    if (quizConfig.mode === 'centuries') {
      isCorrect = currentQuestion.accepted.includes(raw);
      label = `Century ${currentQuestion.label}`;
      expected = currentQuestion.displayAnswer;
    } else if (quizConfig.mode === 'years') {
      isCorrect = parseInt(raw, 10) === currentQuestion.code;
      label = `Year ${currentQuestion.num}`;
      expected = String(currentQuestion.code);
    } else if (quizConfig.mode === 'months') {
      isCorrect = parseInt(raw, 10) === currentQuestion.code;
      label = `${currentQuestion.name}-${currentQuestion.num}`;
      expected = String(currentQuestion.code);
    } else if (quizConfig.mode === 'days') {
      isCorrect = parseInt(raw, 10) === currentQuestion.code;
      label = `${getOrdinal(currentQuestion.day)} day`;
      expected = String(currentQuestion.code);
    }

    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      setHintPopup(null);
      setFlashState('correct');
      setTimeout(() => {
        setFlashState(null);
        pickNextQuestion(availableQuestions);
      }, 260);
    } else {
      setFlashState('wrong');
      if (quizConfig.mode === 'years') {
        setHintPopup(`${currentQuestion.hint}...`);
      }
      setMistakes((prev) => {
        if (prev.some((m) => m.type === 'hc' && m.label === label && m.guessed === raw)) return prev;
        return [...prev, { type: 'hc', label, correct: expected, guessed: raw }];
      });
      setTimeout(() => {
        setFlashState(null);
        setInputValue('');
        inputRef.current?.focus();
      }, 260);
    }
  };

  // ==========================================
  // 9. LIVE HOST & STUDENT HANDLERS
  // ==========================================

  const handleCreateLiveRoom = (categoryId, categoryTitle) => {
    const pin = String(Math.floor(100000 + Math.random() * 900000));
    const questions = buildLiveQuestions(categoryId);
    processedEventIdsRef.current = new Set();
    setCloudConnected(false);

    const newRoom = {
      pin,
      hostName: adminUser?.displayName || 'Mr.Moon',
      categoryId,
      categoryTitle,
      timeLimit: liveTimeLimit,
      status: 'lobby',
      currentIndex: 0,
      totalQuestions: questions.length,
      phaseEndsAt: 0,
      questionStartedAt: 0,
      questions,
      players: [],
      updatedAt: Date.now()
    };

    setRoomPin(pin);
    broadcastHostRoom(pin, newRoom);
    setRoute('live-host');
  };

  const handleAddDemoStudents = () => {
    const current = roomDataRef.current;
    if (!current || !roomPin) return;
    const demoNames = ['Maya', 'Leo', 'Chloe', 'Noah', 'Zoe'];
    const existingNames = new Set((current.players || []).map((p) => p.displayName));
    const additions = demoNames
      .filter((name) => !existingNames.has(name))
      .slice(0, 3)
      .map((name, idx) => ({
        userId: `bot_${Date.now()}_${idx}`,
        displayName: name,
        avatarId: AVATAR_OPTIONS[(idx + 1) % AVATAR_OPTIONS.length].id,
        score: 0,
        lastPoints: 0,
        lastCorrect: false,
        lastAnsweredIndex: -1,
        isBot: true
      }));
    const updated = { ...current, players: [...(current.players || []), ...additions], updatedAt: Date.now() };
    broadcastHostRoom(roomPin, updated);
  };

  const handleHostStartOrNext = () => {
    const current = roomDataRef.current;
    if (!current || !roomPin) return;
    if (current.status === 'lobby') {
      const updated = {
        ...current,
        status: 'intro',
        currentIndex: 0,
        phaseEndsAt: Date.now() + 3000,
        updatedAt: Date.now()
      };
      broadcastHostRoom(roomPin, updated);
    } else if (current.status === 'reveal') {
      const updated = { ...current, status: 'leaderboard', updatedAt: Date.now() };
      broadcastHostRoom(roomPin, updated);
    } else if (current.status === 'leaderboard') {
      const nextIdx = current.currentIndex + 1;
      if (nextIdx >= current.questions.length) {
        const updated = { ...current, status: 'podium', updatedAt: Date.now() };
        broadcastHostRoom(roomPin, updated);
      } else {
        const updated = {
          ...current,
          status: 'intro',
          currentIndex: nextIdx,
          phaseEndsAt: Date.now() + 3000,
          updatedAt: Date.now()
        };
        broadcastHostRoom(roomPin, updated);
      }
    }
  };

  const handleJoinLiveRoom = (pin, initialRoom) => {
    const room = initialRoom || getLocalRoom(pin);
    if (!room) return;

    const myEntry = {
      userId: localUserId,
      displayName: profile?.displayName || 'Student',
      avatarId: profile?.avatarId || 'memo-blue',
      score: 0,
      lastPoints: 0,
      lastCorrect: false,
      lastAnsweredIndex: -1,
      isBot: false
    };

    // Broadcast join event to Host via cross-device cloud relay
    publishCloudEvent(pin, { type: 'join', player: myEntry });

    // Also update localStorage if running in the same browser
    const localRoom = getLocalRoom(pin);
    if (localRoom) {
      const players = [...(localRoom.players || [])];
      if (!players.some((p) => p.userId === localUserId)) {
        players.push(myEntry);
        setLocalRoom(pin, { ...localRoom, players, updatedAt: Date.now() });
      }
    }

    const optimisticPlayers = [...(room.players || [])];
    if (!optimisticPlayers.some((p) => p.userId === localUserId)) {
      optimisticPlayers.push(myEntry);
    }

    setStudentAnsweredIdx(-1);
    setRoomPin(pin);
    setRoomData({ ...room, players: optimisticPlayers });
    setIsJoinModalOpen(false);
    setIsProfileModalOpen(false);
    setRoute('live-student');
  };

  const handleStudentSubmitLive = (payload) => {
    const current = roomDataRef.current;
    if (!current || !roomPin || current.status !== 'question') return;
    if (studentAnsweredIdx === current.currentIndex) return;

    const q = current.currentQuestion || current.questions?.[current.currentIndex];
    if (!q) return;

    let isCorrect = false;
    if (q.inputType === 'mc') {
      isCorrect = payload.optionIndex === q.correctIndex;
    } else if (q.inputType === 'type-name') {
      const clean = (payload.name || '').trim().toLowerCase();
      isCorrect = (q.acceptedAnswers || []).some((a) => a.toLowerCase() === clean);
    } else if (q.inputType === 'type-both') {
      const clean = (payload.name || '').trim().toLowerCase();
      const ord = parseInt(payload.order, 10);
      const okName = (q.acceptedAnswers || []).some((a) => a.toLowerCase() === clean);
      const okOrd = (q.acceptedOrders || []).includes(ord);
      isCorrect = okName && okOrd;
    }

    const elapsed = (Date.now() - (current.questionStartedAt || Date.now())) / 1000;
    const earned = isCorrect ? calculateQuestionPoints(elapsed, 0) : 0;

    setStudentAnsweredIdx(current.currentIndex);

    // Send answer event to Host over cross-device cloud relay
    publishCloudEvent(roomPin, {
      type: 'answer',
      userId: localUserId,
      displayName: profile?.displayName || 'Student',
      avatarId: profile?.avatarId || 'memo-blue',
      questionIndex: current.currentIndex,
      isCorrect,
      earned
    });

    // Update optimistic student view & same-browser storage
    const updatedPlayers = (current.players || []).map((pl) => {
      if (pl.userId !== localUserId) return pl;
      return {
        ...pl,
        score: (pl.score || 0) + earned,
        lastPoints: earned,
        lastCorrect: isCorrect,
        lastAnsweredIndex: current.currentIndex
      };
    });

    const optimisticRoom = { ...current, players: updatedPlayers, updatedAt: Date.now() };
    setRoomData(optimisticRoom);

    const localRoom = getLocalRoom(roomPin);
    if (localRoom) {
      const localPlayers = (localRoom.players || []).map((pl) =>
        pl.userId === localUserId
          ? {
              ...pl,
              score: (pl.score || 0) + earned,
              lastPoints: earned,
              lastCorrect: isCorrect,
              lastAnsweredIndex: current.currentIndex
            }
          : pl
      );
      setLocalRoom(roomPin, { ...localRoom, players: localPlayers, updatedAt: Date.now() });
    }

    setLiveTypeName('');
    setLiveTypeOrder('');
    if (earned > 0) addPoints(earned);
  };

  const getMenuHomeRoute = () => {
    if (profile?.track === 'speed-math') return 'speed-math-menu';
    if (profile?.track === 'super-memory') return 'super-memory-menu';
    return 'home';
  };

  // ==========================================
  // 10. SHARED TOP BAR FOR MENUS
  // ==========================================

  const renderMenuHeader = () => (
    <div className="w-full max-w-4xl mx-auto flex items-center justify-between px-4 pt-4 pb-2">
      <button
        onClick={() => setIsAdminModalOpen(true)}
        className="flex items-center gap-2 bg-white hover:bg-[#F8F6FC] text-[#583F99] font-bold px-3.5 py-2 rounded-2xl border-2 border-[#583F99]/20 shadow-sm transition-all text-sm md:text-base"
      >
        <Shield size={18} className="text-[#FCAF17]" />
        <span>{adminUser ? adminUser.displayName : 'Admin'}</span>
      </button>

      {profile && (
        <button
          onClick={() => setIsProfileModalOpen(true)}
          className="flex items-center gap-2.5 bg-white hover:bg-[#EEF9FD] pl-2 pr-4 py-1.5 rounded-2xl border-2 border-[#27AAE1]/35 shadow-sm transition-all"
        >
          <ProfileAvatar avatarId={profile.avatarId} size={36} className="border-2 border-[#27AAE1]" />
          <div className="text-left leading-tight">
            <div className="font-extrabold text-[#583F99] text-sm md:text-base">{profile.displayName}</div>
            <div className="text-xs font-bold text-[#27AAE1]">{profile.totalScore.toLocaleString()} pts</div>
          </div>
        </button>
      )}
    </div>
  );

  // ==========================================
  // 11. SCREENS
  // ==========================================

  // LIVE HOST SCREEN
  if (route === 'live-host' && roomData) {
    const safePlayers = roomData.players || [];
    const sortedPlayers = [...safePlayers].sort((a, b) => (b.score || 0) - (a.score || 0));
    const currentQ = roomData.questions[roomData.currentIndex];
    const totalQs = roomData.questions.length;

    return (
      <div className="min-h-screen bg-[#3B2667] text-white flex flex-col p-4 md:p-6 font-sans">
        <div className="flex items-center justify-between max-w-5xl mx-auto w-full mb-4">
          <div className="flex items-center gap-3">
            <span className="bg-[#FCAF17] text-[#3B2667] font-black px-3.5 py-1.5 rounded-xl text-sm uppercase tracking-wider">
              PIN: {roomPin}
            </span>
            <span className={`px-3 py-1 rounded-xl text-xs font-bold uppercase tracking-wider ${cloudConnected ? 'bg-[#9ACA3C]/25 text-[#9ACA3C]' : 'bg-white/15 text-purple-200'}`}>
              {cloudConnected ? 'Live Cloud Online' : 'Connecting Cloud...'}
            </span>
            <span className="text-[#27AAE1] font-bold text-sm md:text-base hidden sm:inline">
              {roomData.categoryTitle}
            </span>
          </div>
          <button
            onClick={() => {
              setRoute('live-host-menu');
              setRoomPin(null);
              setRoomData(null);
            }}
            className="bg-white/15 hover:bg-rose-500 text-white font-bold px-4 py-2 rounded-xl transition-colors text-sm"
          >
            Exit Host
          </button>
        </div>

        {/* LOBBY */}
        {roomData.status === 'lobby' && (
          <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full text-center">
            <div className="text-[#27AAE1] text-xl md:text-2xl font-bold uppercase tracking-widest mb-2">
              Join from any phone or laptop with Quiz PIN
            </div>
            <div className="bg-white text-[#583F99] text-6xl md:text-8xl font-black px-10 py-5 rounded-3xl shadow-2xl tracking-[0.15em] mb-4 border-4 border-[#FCAF17]">
              {roomPin}
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#FCAF17] mb-6">{roomData.categoryTitle}</h2>

            <div className="w-full bg-[#583F99]/60 border-2 border-[#845BA6] rounded-3xl p-6 mb-6 min-h-[160px]">
              <div className="text-white/80 text-lg font-bold mb-4 flex items-center justify-center gap-2">
                <Users size={22} /> Waiting for students ({safePlayers.length} joined)...
              </div>
              {safePlayers.length === 0 ? (
                <div className="text-purple-200 text-lg py-2">
                  Students can open Profile → Join Live Quiz on their phone or laptop and enter PIN {roomPin}!
                </div>
              ) : (
                <div className="flex flex-wrap justify-center gap-3">
                  {safePlayers.map((pl) => (
                    <div
                      key={pl.userId}
                      className="flex items-center gap-2 bg-white text-[#583F99] font-extrabold px-4 py-2 rounded-2xl shadow"
                    >
                      <ProfileAvatar avatarId={pl.avatarId} size={30} />
                      <span>{pl.displayName}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={handleAddDemoStudents}
                className="bg-[#27AAE1] hover:bg-[#1E98CC] text-white font-bold text-xl px-6 py-4 rounded-2xl border-b-8 border-[#1A7FA8] active:border-b-0 transition-all flex items-center gap-2 shadow-lg"
              >
                <Bot size={22} /> + Add Demo Students
              </button>
              <button
                onClick={handleHostStartOrNext}
                className="bg-[#9ACA3C] hover:bg-[#8BB932] text-white font-black text-2xl md:text-3xl px-10 py-4 rounded-2xl border-b-8 border-[#759E25] active:border-b-0 transition-all uppercase tracking-wider flex items-center gap-3 shadow-xl"
              >
                <Play size={26} fill="currentColor" /> Start Quiz ({totalQs} Qs)
              </button>
            </div>
          </div>
        )}

        {/* INTRO */}
        {roomData.status === 'intro' && currentQ && (
          <div className="flex-1 flex flex-col items-center justify-center text-center max-w-3xl mx-auto">
            <div className="bg-[#27AAE1] text-white font-bold px-5 py-1.5 rounded-full text-lg uppercase tracking-wider mb-4">
              Question {roomData.currentIndex + 1} / {totalQs} • {currentQ.tier}
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">{currentQ.prompt}</h2>
            <div className="text-7xl font-black text-[#FCAF17] animate-bounce">{liveCountdown || 1}</div>
          </div>
        )}

        {/* ACTIVE QUESTION */}
        {roomData.status === 'question' && currentQ && (
          <div className="flex-1 flex flex-col items-center justify-between max-w-5xl mx-auto w-full py-2">
            <div className="w-full flex items-center justify-between">
              <span className="bg-white/15 px-4 py-1.5 rounded-xl font-bold">
                Q {roomData.currentIndex + 1} / {totalQs} ({currentQ.tier})
              </span>
              <div className="w-16 h-16 rounded-full bg-[#FCAF17] text-[#3B2667] font-black text-3xl flex items-center justify-center shadow-lg">
                {liveCountdown}
              </div>
              <span className="bg-white/15 px-4 py-1.5 rounded-xl font-bold">
                {safePlayers.filter((p) => p.lastAnsweredIndex === roomData.currentIndex).length} / {safePlayers.length} Answered
              </span>
            </div>

            <div className="flex flex-col items-center my-4 text-center">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4">{currentQ.prompt}</h2>
              {(currentQ.imageUrl || currentQ.presNum) && currentQ.inputType !== 'type-name' && (
                <PresidentPortrait
                  num={currentQ.presNum}
                  imageUrl={currentQ.imageUrl}
                  className="w-40 h-52 md:w-48 md:h-60 object-cover object-top rounded-2xl border-4 border-white shadow-xl"
                />
              )}
              {currentQ.ordinalNum && (
                <div className="text-7xl md:text-8xl font-black text-[#FCAF17] mt-2">
                  {getOrdinal(currentQ.ordinalNum)}
                </div>
              )}
            </div>

            {currentQ.inputType === 'mc' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                {currentQ.options.map((opt, idx) => {
                  const style = MATH_CHOICES[idx % 4];
                  return (
                    <div
                      key={idx}
                      className={`${style.bg} ${style.border} border-b-8 rounded-2xl p-4 md:p-5 flex items-center gap-4 shadow-lg`}
                    >
                      <span className={`${style.badge} w-12 h-12 rounded-xl flex items-center justify-center text-3xl font-black shrink-0`}>
                        {style.symbol}
                      </span>
                      <span className="text-xl md:text-2xl font-extrabold text-left">{opt}</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-[#583F99]/80 border-2 border-[#845BA6] rounded-2xl px-8 py-4 text-2xl font-bold text-purple-100">
                Students are typing their answer on their devices...
              </div>
            )}
          </div>
        )}

        {/* REVEAL */}
        {roomData.status === 'reveal' && currentQ && (
          <div className="flex-1 flex flex-col items-center justify-center max-w-3xl mx-auto text-center">
            <div className="text-[#9ACA3C] text-xl font-bold uppercase tracking-widest mb-2">Correct Answer</div>
            <div className="bg-white text-[#583F99] text-4xl md:text-5xl font-black px-8 py-6 rounded-3xl shadow-2xl border-4 border-[#9ACA3C] mb-8">
              {currentQ.correctDisplay}
            </div>
            <button
              onClick={handleHostStartOrNext}
              className="bg-[#27AAE1] hover:bg-[#1E98CC] text-white font-black text-2xl px-10 py-4 rounded-2xl border-b-8 border-[#1A7FA8] active:border-b-0 flex items-center gap-3 uppercase tracking-wider"
            >
              Leaderboard <ArrowRight size={24} />
            </button>
          </div>
        )}

        {/* LEADERBOARD */}
        {roomData.status === 'leaderboard' && (
          <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full">
            <h2 className="text-4xl md:text-5xl font-black text-[#FCAF17] mb-6">Leaderboard</h2>
            <div className="w-full flex flex-col gap-3 mb-8">
              {sortedPlayers.length === 0 ? (
                <div className="text-center text-purple-200 text-2xl py-6">No students joined yet.</div>
              ) : (
                sortedPlayers.slice(0, 6).map((pl, idx) => (
                  <div
                    key={pl.userId}
                    className="bg-white text-[#3B2667] rounded-2xl p-4 flex items-center justify-between shadow-lg"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-[#583F99] text-white font-black flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <ProfileAvatar avatarId={pl.avatarId} size={36} />
                      <span className="text-xl font-extrabold">{pl.displayName}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-black text-[#583F99]">{pl.score || 0}</span>
                      <span className="text-xs font-bold text-[#845BA6] ml-1">pts</span>
                    </div>
                  </div>
                ))
              )}
            </div>
            <button
              onClick={handleHostStartOrNext}
              className="bg-[#9ACA3C] hover:bg-[#8BB932] text-white font-black text-2xl px-10 py-4 rounded-2xl border-b-8 border-[#759E25] active:border-b-0 flex items-center gap-3 uppercase tracking-wider"
            >
              {roomData.currentIndex + 1 >= totalQs ? 'Final Podium' : 'Next Question'} <ArrowRight size={24} />
            </button>
          </div>
        )}

        {/* PODIUM */}
        {roomData.status === 'podium' && (
          <div className="flex-1 flex flex-col items-center justify-center max-w-3xl mx-auto w-full text-center">
            <Trophy size={72} className="text-[#FCAF17] mb-3" />
            <h2 className="text-5xl font-black text-[#FCAF17] mb-8">Final Podium</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-8">
              {sortedPlayers.slice(0, 3).map((pl, idx) => (
                <div
                  key={pl.userId}
                  className={`rounded-3xl p-6 flex flex-col items-center shadow-2xl ${
                    idx === 0
                      ? 'bg-[#FCAF17] text-[#3B2667] md:-translate-y-4'
                      : idx === 1
                      ? 'bg-white text-[#583F99]'
                      : 'bg-[#27AAE1] text-white'
                  }`}
                >
                  <div className="text-2xl font-black mb-2">#{idx + 1}</div>
                  <ProfileAvatar avatarId={pl.avatarId} size={64} className="mb-3 border-4 border-white" />
                  <div className="text-2xl font-extrabold">{pl.displayName}</div>
                  <div className="text-3xl font-black mt-1">{pl.score || 0} pts</div>
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                setRoute('live-host-menu');
                setRoomPin(null);
                setRoomData(null);
              }}
              className="bg-white text-[#583F99] font-black text-xl px-8 py-4 rounded-2xl border-b-[6px] border-gray-300 uppercase tracking-wider"
            >
              Back to Host Menu
            </button>
          </div>
        )}
      </div>
    );
  }

  // LIVE STUDENT SCREEN
  if (route === 'live-student' && roomData) {
    const myPlayer = (roomData.players || []).find((p) => p.userId === localUserId);
    const currentQ = roomData.currentQuestion || roomData.questions?.[roomData.currentIndex];
    const hasAnsweredCurrent =
      studentAnsweredIdx === roomData.currentIndex || myPlayer?.lastAnsweredIndex === roomData.currentIndex;

    return (
      <div className="min-h-screen bg-[#F5F3FA] flex flex-col font-sans">
        <div className="bg-[#583F99] text-white px-4 py-3 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2">
            <ProfileAvatar avatarId={myPlayer?.avatarId || profile?.avatarId} size={32} />
            <span className="font-extrabold">{myPlayer?.displayName || profile?.displayName || 'Student'}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-[#FCAF17] text-[#3B2667] font-black px-3 py-1 rounded-xl">
              {myPlayer?.score || 0} pts
            </span>
            <button
              onClick={() => {
                setRoute(getMenuHomeRoute());
                setRoomPin(null);
                setRoomData(null);
              }}
              className="text-white/80 hover:text-white text-sm font-bold"
            >
              Leave
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-4 max-w-xl mx-auto w-full text-center">
          {roomData.status === 'lobby' && (
            <div>
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-4xl font-black text-[#583F99] mb-2">You're In!</h2>
              <p className="text-[#845BA6] text-xl font-bold">Waiting for {roomData.hostName} to start the quiz...</p>
            </div>
          )}

          {roomData.status === 'intro' && (
            <div>
              <h2 className="text-4xl font-black text-[#583F99] mb-3">Get Ready!</h2>
              <div className="text-7xl font-black text-[#27AAE1] animate-bounce">{liveCountdown || 1}</div>
            </div>
          )}

          {roomData.status === 'question' && currentQ && (
            hasAnsweredCurrent ? (
              <div>
                <div className="text-6xl mb-4 animate-bounce">🔒</div>
                <h3 className="text-4xl font-extrabold text-[#583F99] mb-2">Answer Locked In!</h3>
                <p className="text-xl text-[#845BA6] font-bold">
                  Waiting for other students & timer ({liveCountdown}s)...
                </p>
              </div>
            ) : currentQ.inputType === 'mc' ? (
              <div className="w-full flex flex-col gap-4">
                <div className="text-2xl font-black text-[#583F99] mb-2">
                  Pick the matching symbol ({liveCountdown}s)
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {currentQ.options.map((opt, idx) => {
                    const style = MATH_CHOICES[idx % 4];
                    return (
                      <button
                        key={idx}
                        onClick={() => handleStudentSubmitLive({ optionIndex: idx })}
                        className={`${style.bg} ${style.border} border-b-8 active:border-b-0 text-white rounded-2xl py-8 px-4 flex flex-col items-center justify-center gap-2 shadow-lg transition-all`}
                      >
                        <span className="text-5xl font-black">{style.symbol}</span>
                        <span className="text-base md:text-lg font-extrabold">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleStudentSubmitLive({ name: liveTypeName, order: liveTypeOrder });
                }}
                className="w-full flex flex-col gap-3"
              >
                <div className="text-2xl font-black text-[#583F99] mb-2">
                  {currentQ.prompt} ({liveCountdown}s)
                </div>
                {currentQ.inputType === 'type-both' && (
                  <input
                    type="number"
                    value={liveTypeOrder}
                    onChange={(e) => setLiveTypeOrder(e.target.value)}
                    placeholder="Order # (e.g. 16)"
                    className="w-full text-center text-2xl font-bold bg-white border-2 border-[#845BA6]/40 rounded-2xl py-4"
                    autoFocus
                  />
                )}
                <input
                  type="text"
                  value={liveTypeName}
                  onChange={(e) => setLiveTypeName(e.target.value)}
                  placeholder="Type President's Name..."
                  className="w-full text-center text-2xl font-bold bg-white border-2 border-[#845BA6]/40 rounded-2xl py-4"
                  autoFocus={currentQ.inputType !== 'type-both'}
                />
                <button
                  type="submit"
                  className="w-full bg-[#9ACA3C] text-white font-black text-2xl py-4 rounded-2xl border-b-8 border-[#759E25] uppercase tracking-wider"
                >
                  Submit
                </button>
              </form>
            )
          )}

          {(roomData.status === 'reveal' || roomData.status === 'leaderboard') && (
            <div>
              <div className="text-6xl mb-3">{myPlayer?.lastCorrect ? '✅' : '❌'}</div>
              <h2 className="text-4xl font-black text-[#583F99] mb-2">
                {myPlayer?.lastCorrect ? `+${myPlayer.lastPoints} pts!` : 'Nice Try!'}
              </h2>
              <p className="text-xl text-[#845BA6] font-bold">Look at the Host screen for the leaderboard!</p>
            </div>
          )}

          {roomData.status === 'podium' && (
            <div>
              <Trophy size={68} className="text-[#FCAF17] mx-auto mb-3" />
              <h2 className="text-4xl font-black text-[#583F99] mb-2">Quiz Complete!</h2>
              <p className="text-2xl font-black text-[#27AAE1] mb-6">Final Score: {myPlayer?.score || 0} pts</p>
              <button
                onClick={() => {
                  setRoute(getMenuHomeRoute());
                  setRoomPin(null);
                  setRoomData(null);
                }}
                className="bg-[#583F99] text-white font-bold text-xl px-8 py-4 rounded-2xl border-b-[6px] border-[#3B2667]"
              >
                Back to Menu
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // HOST LIVE MENU
  if (route === 'live-host-menu') {
    return (
      <div className="min-h-screen bg-[#F5F3FA] flex flex-col font-sans">
        {renderMenuHeader()}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="max-w-xl w-full">
            <button
              onClick={() => setRoute(getMenuHomeRoute())}
              className="mb-4 flex items-center text-[#583F99] font-bold hover:text-[#27AAE1]"
            >
              <ChevronLeft size={24} /> Back
            </button>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#583F99] mb-2 text-center">
              Host <span className="text-[#27AAE1]">Live Quiz</span>
            </h2>
            <p className="text-[#845BA6] text-center text-lg mb-5 font-semibold">
              Choose a Live Quiz Category ({liveTimeLimit}s per question)
            </p>

            <div className="bg-[#27AAE1]/10 border-2 border-[#27AAE1]/40 text-[#3B2667] p-3.5 rounded-2xl mb-5 text-center text-sm md:text-base">
              <strong>Live Cross-Device Mode:</strong> Students on any phone, tablet, or laptop can open{' '}
              <strong>Profile → Join Live Quiz</strong> and enter your 6-digit PIN!
            </div>

            <div className="flex flex-col gap-4">
              <button
                onClick={() => handleCreateLiveRoom('presidents-who-knows-most', 'Presidents: Who knows MOST?!')}
                className="w-full bg-[#583F99] hover:bg-[#4B3485] text-white text-left p-6 rounded-3xl border-b-8 border-[#3B2667] active:border-b-0 transition-all shadow-lg"
              >
                <div className="text-2xl md:text-3xl font-extrabold text-[#FCAF17]">
                  Presidents: Who knows MOST?!
                </div>
                <div className="text-purple-100 text-base mt-1 font-semibold">
                  25-question point race • 7 Easy, 9 Medium, 9 Hard
                </div>
              </button>

              <button
                onClick={() => handleCreateLiveRoom('presidents-trivia', 'Presidents: Trivia')}
                className="w-full bg-[#27AAE1] hover:bg-[#1E98CC] text-white text-left p-6 rounded-3xl border-b-8 border-[#1A7FA8] active:border-b-0 transition-all shadow-lg"
              >
                <div className="text-2xl md:text-3xl font-extrabold">Presidents: Trivia</div>
                <div className="text-sky-100 text-base mt-1 font-semibold">
                  15 historical presidential facts • Math symbol choices (+, −, ×, ÷)
                </div>
              </button>
            </div>
          </div>
        </div>
        <ArcadeProfileOverlay
          profile={profile}
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          onSaveName={(n) => (profile ? updateDisplayName(n) : createProfile(n))}
          onSelectAvatar={updateAvatar}
          onReset={() => {
            resetProfile();
            setIsProfileModalOpen(false);
            setRoute('home');
          }}
          onOpenJoinLive={() => {
            setIsProfileModalOpen(false);
            setIsJoinModalOpen(true);
          }}
        />
        <AdminPortalModal
          isOpen={isAdminModalOpen}
          onClose={() => setIsAdminModalOpen(false)}
          adminUser={adminUser}
          onLogin={setAdminUser}
          onLogout={() => setAdminUser(null)}
          liveTimeLimit={liveTimeLimit}
          setLiveTimeLimit={setLiveTimeLimit}
          onOpenHostLive={() => {
            setIsAdminModalOpen(false);
            setRoute('live-host-menu');
          }}
        />
        <JoinLiveModal isOpen={isJoinModalOpen} onClose={() => setIsJoinModalOpen(false)} onJoinPin={handleJoinLiveRoom} />
      </div>
    );
  }

  // HOME / TRACK SELECTION (SIDE-BY-SIDE)
  if (route === 'home') {
    return (
      <div className="min-h-screen bg-[#F5F3FA] flex flex-col font-sans">
        {renderMenuHeader()}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="max-w-2xl w-full text-center">
            <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-2">
              <span className="text-[#583F99]">Memo</span>
              <span className="text-[#27AAE1]">Quiz</span>
            </h1>
            <p className="text-[#845BA6] text-xl md:text-2xl font-bold mb-10">Choose Your Program</p>

            <div className="grid grid-cols-2 gap-4 md:gap-6">
              <button
                onClick={() => {
                  setTrack('speed-math');
                  setRoute('speed-math-menu');
                }}
                className="bg-[#27AAE1] hover:bg-[#1E98CC] text-white p-6 md:p-8 rounded-3xl border-b-8 border-[#1A7FA8] active:border-b-0 active:mt-[8px] transition-all flex flex-col items-center justify-center gap-3 shadow-lg"
              >
                <Calculator size={48} className="text-[#FCAF17]" />
                <span className="text-2xl md:text-3xl font-black tracking-wide">Speed Math</span>
                <span className="text-xs md:text-sm font-bold text-sky-100">PEG & Human Calendar</span>
              </button>

              <button
                onClick={() => {
                  setTrack('super-memory');
                  setRoute('super-memory-menu');
                }}
                className="bg-[#583F99] hover:bg-[#4B3485] text-white p-6 md:p-8 rounded-3xl border-b-8 border-[#3B2667] active:border-b-0 active:mt-[8px] transition-all flex flex-col items-center justify-center gap-3 shadow-lg"
              >
                <Brain size={48} className="text-[#9ACA3C]" />
                <span className="text-2xl md:text-3xl font-black tracking-wide">Super Memory</span>
                <span className="text-xs md:text-sm font-bold text-purple-200">PEG & Presidents</span>
              </button>
            </div>
          </div>
        </div>

        <ArcadeProfileOverlay
          profile={profile}
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          onSaveName={(n) => (profile ? updateDisplayName(n) : createProfile(n))}
          onSelectAvatar={updateAvatar}
          onReset={() => {
            resetProfile();
            setIsProfileModalOpen(false);
            setRoute('home');
          }}
          onOpenJoinLive={() => {
            setIsProfileModalOpen(false);
            setIsJoinModalOpen(true);
          }}
        />
        <AdminPortalModal
          isOpen={isAdminModalOpen}
          onClose={() => setIsAdminModalOpen(false)}
          adminUser={adminUser}
          onLogin={setAdminUser}
          onLogout={() => setAdminUser(null)}
          liveTimeLimit={liveTimeLimit}
          setLiveTimeLimit={setLiveTimeLimit}
          onOpenHostLive={() => {
            setIsAdminModalOpen(false);
            setRoute('live-host-menu');
          }}
        />
        <JoinLiveModal isOpen={isJoinModalOpen} onClose={() => setIsJoinModalOpen(false)} onJoinPin={handleJoinLiveRoom} />
      </div>
    );
  }

  // SPEED MATH TRACK MENU (LOCKED — DO NOT EDIT WITHOUT PERMISSION)
  if (route === 'speed-math-menu') {
    return (
      <div className="min-h-screen bg-[#F5F3FA] flex flex-col font-sans">
        {renderMenuHeader()}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="max-w-md w-full text-center">
            <h1 className="text-5xl font-black tracking-tight mb-2">
              <span className="text-[#583F99]">Memo</span>
              <span className="text-[#27AAE1]">Quiz</span>
            </h1>
            <div className="inline-block bg-[#27AAE1]/15 text-[#1A7FA8] font-extrabold px-4 py-1 rounded-full text-sm uppercase tracking-wider mb-8">
              Speed Math Track
            </div>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => setRoute('peg-menu')}
                className="w-full bg-[#583F99] hover:bg-[#4B3485] text-white font-black text-2xl py-5 rounded-2xl border-b-8 border-[#3B2667] active:border-b-0 active:mt-[8px] transition-all uppercase tracking-wider shadow-md"
              >
                PEG
              </button>
              <button
                onClick={() => setRoute('human-calendar-menu')}
                className="w-full bg-[#9ACA3C] hover:bg-[#8BB932] text-white font-black text-2xl py-5 rounded-2xl border-b-8 border-[#759E25] active:border-b-0 active:mt-[8px] transition-all uppercase tracking-wider shadow-md flex items-center justify-center gap-3"
              >
                <Calendar size={26} /> Human Calendar
              </button>
            </div>
          </div>
        </div>

        <ArcadeProfileOverlay
          profile={profile}
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          onSaveName={(n) => (profile ? updateDisplayName(n) : createProfile(n))}
          onSelectAvatar={updateAvatar}
          onReset={() => {
            resetProfile();
            setIsProfileModalOpen(false);
            setRoute('home');
          }}
          onOpenJoinLive={() => {
            setIsProfileModalOpen(false);
            setIsJoinModalOpen(true);
          }}
        />
        <AdminPortalModal
          isOpen={isAdminModalOpen}
          onClose={() => setIsAdminModalOpen(false)}
          adminUser={adminUser}
          onLogin={setAdminUser}
          onLogout={() => setAdminUser(null)}
          liveTimeLimit={liveTimeLimit}
          setLiveTimeLimit={setLiveTimeLimit}
          onOpenHostLive={() => {
            setIsAdminModalOpen(false);
            setRoute('live-host-menu');
          }}
        />
        <JoinLiveModal isOpen={isJoinModalOpen} onClose={() => setIsJoinModalOpen(false)} onJoinPin={handleJoinLiveRoom} />
      </div>
    );
  }

  // SUPER MEMORY TRACK MENU
  if (route === 'super-memory-menu') {
    return (
      <div className="min-h-screen bg-[#F5F3FA] flex flex-col font-sans">
        {renderMenuHeader()}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="max-w-md w-full text-center">
            <h1 className="text-5xl font-black tracking-tight mb-2">
              <span className="text-[#583F99]">Memo</span>
              <span className="text-[#27AAE1]">Quiz</span>
            </h1>
            <div className="inline-block bg-[#583F99]/15 text-[#583F99] font-extrabold px-4 py-1 rounded-full text-sm uppercase tracking-wider mb-8">
              Super Memory Track
            </div>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => setRoute('peg-menu')}
                className="w-full bg-[#583F99] hover:bg-[#4B3485] text-white font-black text-2xl py-5 rounded-2xl border-b-8 border-[#3B2667] active:border-b-0 active:mt-[8px] transition-all uppercase tracking-wider shadow-md"
              >
                PEG
              </button>
              <button
                onClick={() => setRoute('presidents-menu')}
                className="w-full bg-[#FCAF17] hover:bg-[#F5A300] text-[#3B2667] font-black text-2xl py-5 rounded-2xl border-b-8 border-[#C98500] active:border-b-0 active:mt-[8px] transition-all uppercase tracking-wider shadow-md"
              >
                Presidents
              </button>
            </div>
          </div>
        </div>

        <ArcadeProfileOverlay
          profile={profile}
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          onSaveName={(n) => (profile ? updateDisplayName(n) : createProfile(n))}
          onSelectAvatar={updateAvatar}
          onReset={() => {
            resetProfile();
            setIsProfileModalOpen(false);
            setRoute('home');
          }}
          onOpenJoinLive={() => {
            setIsProfileModalOpen(false);
            setIsJoinModalOpen(true);
          }}
        />
        <AdminPortalModal
          isOpen={isAdminModalOpen}
          onClose={() => setIsAdminModalOpen(false)}
          adminUser={adminUser}
          onLogin={setAdminUser}
          onLogout={() => setAdminUser(null)}
          liveTimeLimit={liveTimeLimit}
          setLiveTimeLimit={setLiveTimeLimit}
          onOpenHostLive={() => {
            setIsAdminModalOpen(false);
            setRoute('live-host-menu');
          }}
        />
        <JoinLiveModal isOpen={isJoinModalOpen} onClose={() => setIsJoinModalOpen(false)} onJoinPin={handleJoinLiveRoom} />
      </div>
    );
  }

  // PEG MENU
  if (route === 'peg-menu') {
    return (
      <div className="min-h-screen bg-[#F5F3FA] flex flex-col font-sans">
        {renderMenuHeader()}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="max-w-md w-full">
            <button
              onClick={() => setRoute(getMenuHomeRoute())}
              className="mb-6 flex items-center text-[#583F99] font-bold hover:text-[#27AAE1]"
            >
              <ChevronLeft size={24} /> Back
            </button>
            <h2 className="text-4xl font-extrabold text-[#583F99] mb-8 text-center">PEG System</h2>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => initSoloQuiz('peg', 'practice')}
                className="w-full bg-[#27AAE1] hover:bg-[#1E98CC] text-white font-black text-2xl py-5 rounded-2xl border-b-8 border-[#1A7FA8] active:border-b-0 active:mt-[8px] transition-all tracking-wide shadow-md"
              >
                Practice (25 Qs)
              </button>
              <button
                onClick={() => initSoloQuiz('peg', 'test')}
                className="w-full bg-[#FCAF17] hover:bg-[#F5A300] text-[#3B2667] font-black text-2xl py-5 rounded-2xl border-b-8 border-[#C98500] active:border-b-0 active:mt-[8px] transition-all tracking-wide shadow-md"
              >
                Test (5 Min • All 101)
              </button>
            </div>
          </div>
        </div>
        <ArcadeProfileOverlay
          profile={profile}
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          onSaveName={(n) => (profile ? updateDisplayName(n) : createProfile(n))}
          onSelectAvatar={updateAvatar}
          onReset={() => {
            resetProfile();
            setIsProfileModalOpen(false);
            setRoute('home');
          }}
          onOpenJoinLive={() => {
            setIsProfileModalOpen(false);
            setIsJoinModalOpen(true);
          }}
        />
        <AdminPortalModal
          isOpen={isAdminModalOpen}
          onClose={() => setIsAdminModalOpen(false)}
          adminUser={adminUser}
          onLogin={setAdminUser}
          onLogout={() => setAdminUser(null)}
          liveTimeLimit={liveTimeLimit}
          setLiveTimeLimit={setLiveTimeLimit}
          onOpenHostLive={() => {
            setIsAdminModalOpen(false);
            setRoute('live-host-menu');
          }}
        />
        <JoinLiveModal isOpen={isJoinModalOpen} onClose={() => setIsJoinModalOpen(false)} onJoinPin={handleJoinLiveRoom} />
      </div>
    );
  }

  // PRESIDENTS MENU
  if (route === 'presidents-menu') {
    return (
      <div className="min-h-screen bg-[#F5F3FA] flex flex-col font-sans">
        {renderMenuHeader()}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="max-w-md w-full">
            <button
              onClick={() => setRoute(getMenuHomeRoute())}
              className="mb-6 flex items-center text-[#583F99] font-bold hover:text-[#27AAE1]"
            >
              <ChevronLeft size={24} /> Back
            </button>
            <h2 className="text-4xl font-extrabold text-[#583F99] mb-8 text-center">Presidents</h2>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => initSoloQuiz('presidents', 'easy')}
                className="w-full bg-[#9ACA3C] hover:bg-[#8BB932] text-white font-black text-2xl py-5 rounded-2xl border-b-8 border-[#759E25] active:border-b-0 active:mt-[8px] transition-all tracking-wide shadow-md"
              >
                Easy
              </button>
              <button
                onClick={() => initSoloQuiz('presidents', 'medium')}
                className="w-full bg-[#27AAE1] hover:bg-[#1E98CC] text-white font-black text-2xl py-5 rounded-2xl border-b-8 border-[#1A7FA8] active:border-b-0 active:mt-[8px] transition-all tracking-wide shadow-md"
              >
                Medium
              </button>
              <button
                onClick={() => initSoloQuiz('presidents', 'hard')}
                className="w-full bg-[#583F99] hover:bg-[#4B3485] text-white font-black text-2xl py-5 rounded-2xl border-b-8 border-[#3B2667] active:border-b-0 active:mt-[8px] transition-all tracking-wide shadow-md"
              >
                Hard
              </button>
            </div>
          </div>
        </div>
        <ArcadeProfileOverlay
          profile={profile}
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          onSaveName={(n) => (profile ? updateDisplayName(n) : createProfile(n))}
          onSelectAvatar={updateAvatar}
          onReset={() => {
            resetProfile();
            setIsProfileModalOpen(false);
            setRoute('home');
          }}
          onOpenJoinLive={() => {
            setIsProfileModalOpen(false);
            setIsJoinModalOpen(true);
          }}
        />
        <AdminPortalModal
          isOpen={isAdminModalOpen}
          onClose={() => setIsAdminModalOpen(false)}
          adminUser={adminUser}
          onLogin={setAdminUser}
          onLogout={() => setAdminUser(null)}
          liveTimeLimit={liveTimeLimit}
          setLiveTimeLimit={setLiveTimeLimit}
          onOpenHostLive={() => {
            setIsAdminModalOpen(false);
            setRoute('live-host-menu');
          }}
        />
        <JoinLiveModal isOpen={isJoinModalOpen} onClose={() => setIsJoinModalOpen(false)} onJoinPin={handleJoinLiveRoom} />
      </div>
    );
  }

  // HUMAN CALENDAR MENU (LOCKED — Speed Math Section)
  if (route === 'human-calendar-menu') {
    return (
      <div className="min-h-screen bg-[#F5F3FA] flex flex-col font-sans">
        {renderMenuHeader()}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="max-w-md w-full">
            <button
              onClick={() => setRoute(getMenuHomeRoute())}
              className="mb-6 flex items-center text-[#583F99] font-bold hover:text-[#27AAE1]"
            >
              <ChevronLeft size={24} /> Back
            </button>
            <h2 className="text-4xl font-extrabold text-[#583F99] mb-8 text-center">Human Calendar</h2>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => initSoloQuiz('human-calendar', 'centuries')}
                className="w-full bg-[#583F99] hover:bg-[#4B3485] text-white font-black text-2xl py-4 rounded-2xl border-b-8 border-[#3B2667] active:border-b-0 transition-all shadow-md"
              >
                Centuries
              </button>
              <button
                onClick={() => setRoute('hc-years-menu')}
                className="w-full bg-[#27AAE1] hover:bg-[#1E98CC] text-white font-black text-2xl py-4 rounded-2xl border-b-8 border-[#1A7FA8] active:border-b-0 transition-all shadow-md"
              >
                Years
              </button>
              <button
                onClick={() => initSoloQuiz('human-calendar', 'months')}
                className="w-full bg-[#9ACA3C] hover:bg-[#8BB932] text-white font-black text-2xl py-4 rounded-2xl border-b-8 border-[#759E25] active:border-b-0 transition-all shadow-md"
              >
                Months
              </button>
              <button
                onClick={() => initSoloQuiz('human-calendar', 'days')}
                className="w-full bg-[#FCAF17] hover:bg-[#F5A300] text-[#3B2667] font-black text-2xl py-4 rounded-2xl border-b-8 border-[#C98500] active:border-b-0 transition-all shadow-md"
              >
                Days
              </button>
            </div>
          </div>
        </div>
        <ArcadeProfileOverlay
          profile={profile}
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          onSaveName={(n) => (profile ? updateDisplayName(n) : createProfile(n))}
          onSelectAvatar={updateAvatar}
          onReset={() => {
            resetProfile();
            setIsProfileModalOpen(false);
            setRoute('home');
          }}
          onOpenJoinLive={() => {
            setIsProfileModalOpen(false);
            setIsJoinModalOpen(true);
          }}
        />
        <AdminPortalModal
          isOpen={isAdminModalOpen}
          onClose={() => setIsAdminModalOpen(false)}
          adminUser={adminUser}
          onLogin={setAdminUser}
          onLogout={() => setAdminUser(null)}
          liveTimeLimit={liveTimeLimit}
          setLiveTimeLimit={setLiveTimeLimit}
          onOpenHostLive={() => {
            setIsAdminModalOpen(false);
            setRoute('live-host-menu');
          }}
        />
        <JoinLiveModal isOpen={isJoinModalOpen} onClose={() => setIsJoinModalOpen(false)} onJoinPin={handleJoinLiveRoom} />
      </div>
    );
  }

  // HUMAN CALENDAR YEARS RANGE MENU (LOCKED — Speed Math Section)
  if (route === 'hc-years-menu') {
    const ranges = [
      { label: '1 – 25', bounds: [1, 25], color: 'bg-[#583F99] border-[#3B2667] text-white' },
      { label: '26 – 50', bounds: [26, 50], color: 'bg-[#27AAE1] border-[#1A7FA8] text-white' },
      { label: '51 – 75', bounds: [51, 75], color: 'bg-[#9ACA3C] border-[#759E25] text-white' },
      { label: '76 – 100', bounds: [76, 100], color: 'bg-[#FCAF17] border-[#C98500] text-[#3B2667]' }
    ];
    return (
      <div className="min-h-screen bg-[#F5F3FA] flex flex-col font-sans">
        {renderMenuHeader()}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="max-w-md w-full">
            <button
              onClick={() => setRoute('human-calendar-menu')}
              className="mb-6 flex items-center text-[#583F99] font-bold hover:text-[#27AAE1]"
            >
              <ChevronLeft size={24} /> Back
            </button>
            <h2 className="text-4xl font-extrabold text-[#583F99] mb-8 text-center">Years Practice</h2>
            <div className="grid grid-cols-2 gap-4">
              {ranges.map((r) => (
                <button
                  key={r.label}
                  onClick={() => initSoloQuiz('human-calendar', 'years', r.bounds)}
                  className={`${r.color} font-black text-2xl py-6 rounded-2xl border-b-8 active:border-b-0 transition-all shadow-md`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // END / BREAKDOWN SCREEN
  if (route === 'end') {
    const backTarget =
      quizConfig.type === 'human-calendar'
        ? quizConfig.mode === 'years'
          ? 'hc-years-menu'
          : 'human-calendar-menu'
        : `${quizConfig.type}-menu`;

    return (
      <div className="min-h-screen bg-[#F5F3FA] flex flex-col items-center py-6 px-4 font-sans overflow-y-auto w-full relative">
        {revealStep >= 4 && (
          <button
            onClick={() => setRoute(backTarget)}
            className="absolute top-6 left-6 text-[#583F99] hover:text-[#27AAE1] bg-white p-2 rounded-full shadow-sm border border-[#583F99]/20"
          >
            <X size={28} />
          </button>
        )}

        <div className="w-full max-w-2xl flex flex-col items-center gap-5 mt-8">
          <h2 className="text-4xl md:text-5xl font-black text-[#583F99] tracking-wide">Performance Report</h2>

          <div className="w-full flex flex-col gap-4">
            <div className={`transition-all duration-500 ${revealStep >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              <div className="bg-white p-5 rounded-2xl border-l-8 border-[#27AAE1] flex justify-between items-center shadow-md">
                <div className="text-lg font-bold text-[#845BA6] uppercase tracking-widest flex items-center gap-2">
                  <Clock size={22} className="text-[#27AAE1]" /> Time Taken
                </div>
                <div className="text-3xl md:text-4xl font-black text-[#583F99]">{formatTime(totalTime)}</div>
              </div>
            </div>

            <div className={`transition-all duration-500 ${revealStep >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              <div className="bg-white p-5 rounded-2xl border-l-8 border-[#9ACA3C] flex justify-between items-center shadow-md">
                <div className="text-lg font-bold text-[#5E8219] uppercase tracking-widest flex items-center gap-2">
                  <CheckCircle size={22} className="text-[#9ACA3C]" /> Correct
                </div>
                <div className="text-3xl md:text-4xl font-black text-[#759E25]">{correctCount}</div>
              </div>
            </div>

            <div className={`transition-all duration-500 ${revealStep >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              <div className="bg-white p-5 rounded-2xl border-l-8 border-rose-500 flex justify-between items-center shadow-md">
                <div className="text-lg font-bold text-rose-600 uppercase tracking-widest flex items-center gap-2">
                  <XCircle size={22} className="text-rose-500" /> Mistakes
                </div>
                <div className="text-3xl md:text-4xl font-black text-rose-500">{mistakes.length}</div>
              </div>
            </div>

            {!quizConfig.noPoints && (
              <div className={`transition-all duration-500 ${revealStep >= 4 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'} mt-2`}>
                <div className="bg-[#FFF9E6] p-7 rounded-3xl border-4 border-[#FCAF17] flex flex-col items-center justify-center shadow-lg">
                  <div className="text-base md:text-lg font-extrabold text-[#B87A00] uppercase tracking-[0.2em] mb-1 flex items-center gap-2">
                    <Flame size={22} /> Round Points
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-6xl md:text-7xl font-black text-[#583F99]">{score.toLocaleString()}</span>
                    <span className="text-2xl font-extrabold text-[#845BA6]">pts</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className={`w-full transition-all duration-500 ${revealStep >= 4 ? 'opacity-100' : 'opacity-0 pointer-events-none'} mt-4 pb-12`}>
            <button
              onClick={() => initSoloQuiz(quizConfig.type, quizConfig.mode, quizConfig.extra)}
              className="w-full bg-[#9ACA3C] hover:bg-[#8BB932] text-white font-black text-2xl py-5 rounded-2xl border-b-8 border-[#759E25] active:border-b-0 transition-all uppercase tracking-wider shadow-md mb-8"
            >
              Practice Again
            </button>

            {mistakes.length > 0 && (
              <div className="w-full text-left bg-white p-6 rounded-3xl border-2 border-[#583F99]/15 shadow-md">
                <h3 className="text-xl font-extrabold text-[#583F99] mb-4 uppercase tracking-wider border-b pb-2">
                  Review Mistakes
                </h3>
                <div className="flex flex-col gap-3">
                  {mistakes.map((m, idx) => (
                    <div key={idx} className="bg-[#F8F6FC] p-4 rounded-xl flex items-center justify-between">
                      {m.type === 'peg' ? (
                        <>
                          <div className="flex items-center gap-3">
                            <span className="text-3xl">{m.emoji}</span>
                            <span className="text-lg font-bold text-[#3B2667]">{m.word}</span>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-rose-500 font-bold line-through">You: {m.guessed}</div>
                            <div className="text-lg text-[#759E25] font-black">Correct: {m.correct}</div>
                          </div>
                        </>
                      ) : m.type === 'president' ? (
                        <>
                          <span className="text-lg font-bold text-[#3B2667]">{getOrdinal(m.num)}</span>
                          <div className="text-right">
                            <div className="text-sm text-rose-500 font-bold line-through">You: {m.guessed}</div>
                            <div className="text-lg text-[#759E25] font-black">{m.correctName}</div>
                          </div>
                        </>
                      ) : (
                        <>
                          <span className="text-lg font-bold text-[#3B2667]">{m.label}</span>
                          <div className="text-right">
                            <div className="text-sm text-rose-500 font-bold line-through">You: {m.guessed}</div>
                            <div className="text-lg text-[#759E25] font-black">Correct: {m.correct}</div>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // 12. ACTIVE SOLO PRACTICE / QUIZ SCREEN
  // ==========================================

  const isBlueFire = streak >= 15;
  const isOrangeFire = streak >= 5 && streak < 15;
  const pointsScaleClass = isBlueFire
    ? 'scale-[1.5] origin-left'
    : isOrangeFire
    ? 'scale-[1.3] origin-left'
    : scoreBump
    ? 'scale-110 origin-left'
    : 'scale-100 origin-left';

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${
        flashState === 'correct'
          ? 'bg-[#9ACA3C]/35'
          : flashState === 'wrong'
          ? 'bg-rose-300/60'
          : 'bg-white'
      }`}
    >
      <style>{`
        @keyframes popVanish {
          0% { opacity: 0; transform: translateY(10px) scale(0.8); }
          25% { opacity: 1; transform: translateY(-6px) scale(1.1); }
          100% { opacity: 0; transform: translateY(-28px) scale(0.95); }
        }
        .animate-pop-vanish {
          animation: popVanish 0.55s ease-out forwards;
        }
        @keyframes firePulseOrange {
          0%, 100% { text-shadow: 0 0 8px #ff9800, 0 0 18px #ff5722; }
          50% { text-shadow: 0 0 14px #ffc107, 0 0 28px #ff3d00; }
        }
        .on-fire-points {
          color: #ea580c;
          animation: firePulseOrange 0.8s ease-in-out infinite;
        }
        @keyframes firePulseBlue {
          0%, 100% { text-shadow: 0 0 10px #38bdf8, 0 0 22px #2563eb; }
          50% { text-shadow: 0 0 18px #7dd3fc, 0 0 34px #1d4ed8; }
        }
        .on-blue-fire-points {
          color: #2563eb;
          animation: firePulseBlue 0.7s ease-in-out infinite;
        }
      `}</style>

      {/* TOP HEADER */}
      <div className="p-4 flex items-center justify-between z-10 max-w-4xl mx-auto w-full mt-1">
        <div className="flex items-center gap-4">
          <div className="bg-[#F5F3FA] px-4 py-2 rounded-xl text-[#583F99] font-extrabold text-base md:text-lg border-2 border-[#583F99]/15">
            {totalQuestionsCount - availableQuestions.length + 1}{' '}
            <span className="opacity-50">/ {totalQuestionsCount}</span>
          </div>

          {!quizConfig.noPoints && (
            <div className="relative flex items-center">
              <div
                className={`flex items-baseline gap-1 font-black text-2xl md:text-3xl transition-transform duration-300 ${pointsScaleClass} ${
                  isBlueFire
                    ? 'on-blue-fire-points'
                    : isOrangeFire
                    ? 'on-fire-points'
                    : 'text-[#583F99]'
                }`}
              >
                {(isOrangeFire || isBlueFire) && (
                  <Flame
                    size={24}
                    fill="currentColor"
                    className={`mr-0.5 self-center animate-bounce ${isBlueFire ? 'text-sky-500' : 'text-orange-500'}`}
                  />
                )}
                <span>{displayScore.toLocaleString()}</span>
                <span className="text-sm md:text-base font-extrabold opacity-75">pts</span>
              </div>

              {floatingPoint && (
                <div
                  key={floatingPoint.id}
                  className="absolute left-full ml-4 bg-[#9ACA3C] text-white text-sm md:text-base font-black px-3 py-1 rounded-full shadow-md animate-pop-vanish pointer-events-none whitespace-nowrap"
                >
                  {floatingPoint.text}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          {quizConfig.type === 'peg' && quizConfig.mode === 'test' && (
            <div
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-black text-lg border-2 ${
                pegTestSecondsLeft <= 30
                  ? 'bg-rose-100 text-rose-600 border-rose-300 animate-pulse'
                  : 'bg-[#FFF9E6] text-[#B87A00] border-[#FCAF17]'
              }`}
            >
              <Clock size={18} />
              <span>{formatTime(pegTestSecondsLeft)}</span>
            </div>
          )}

          <button
            onClick={handleEndEarly}
            className="bg-rose-100 text-rose-600 hover:bg-rose-500 hover:text-white font-extrabold py-2 px-4 rounded-xl transition-colors border-2 border-rose-200"
          >
            END
          </button>
        </div>
      </div>

      {/* MAIN QUIZ AREA */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-6 w-full max-w-2xl mx-auto">
        {currentQuestion && (
          <div className="w-full flex flex-col items-center justify-between flex-1 max-h-[680px] pb-4">
            {/* QUESTION PROMPT */}
            <div className="flex flex-col items-center justify-center flex-1 w-full text-center">
              {quizConfig.type === 'peg' && (
                <>
                  <div className="mb-4 flex items-center justify-center">
                    {currentQuestion.image ? (
                      <SmartImage
                        src={currentQuestion.image}
                        alt={currentQuestion.word}
                        className="w-[115px] h-[115px] md:w-[150px] md:h-[150px] object-contain rounded-2xl drop-shadow-md"
                        fallbackEmoji={currentQuestion.emoji}
                        emojiClassName="text-[115px] md:text-[150px] leading-none drop-shadow-md select-none"
                      />
                    ) : (
                      <div className="text-[115px] md:text-[150px] leading-none drop-shadow-md select-none">
                        {currentQuestion.emoji}
                      </div>
                    )}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black text-[#3B2667] capitalize">
                    {currentQuestion.word}
                  </h2>
                </>
              )}

              {quizConfig.type === 'presidents' && (
                <>
                  {(quizConfig.mode === 'easy' || quizConfig.mode === 'hard') && (
                    <div className="mb-5 bg-white p-2 rounded-2xl shadow-lg border-2 border-[#27AAE1]/30">
                      <PresidentPortrait
                        num={currentQuestion.num}
                        correctName={currentQuestion.correctName}
                        imageUrl={currentQuestion.imageUrl}
                        className="w-48 h-60 md:w-56 md:h-72 object-cover rounded-xl bg-gray-100 object-top"
                      />
                    </div>
                  )}
                  {quizConfig.mode === 'medium' && (
                    <h2 className="text-3xl md:text-5xl font-extrabold text-[#3B2667] leading-tight">
                      Who was the
                      <span className="text-[#583F99] text-6xl md:text-[84px] block my-3">
                        {getOrdinal(currentQuestion.num)}
                      </span>
                      President?
                    </h2>
                  )}
                  {quizConfig.mode === 'easy' && (
                    <h2 className="text-2xl font-bold text-[#845BA6]">Who is this President?</h2>
                  )}
                  {quizConfig.mode === 'hard' && (
                    <h2 className="text-xl font-bold text-[#845BA6]">Identify Order # & Name</h2>
                  )}
                </>
              )}

              {quizConfig.type === 'human-calendar' && (
                <div className="flex flex-col items-center">
                  <span className="bg-[#9ACA3C]/20 text-[#5E8219] font-extrabold px-4 py-1 rounded-full text-sm uppercase tracking-wider mb-4">
                    Human Calendar • {quizConfig.mode}
                  </span>
                  <h2 className="text-4xl md:text-5xl font-black text-[#583F99] leading-tight">
                    {quizConfig.mode === 'centuries' && `Value/Code of ${currentQuestion.label}?`}
                    {quizConfig.mode === 'years' && `Value/Code of ${currentQuestion.num}?`}
                    {quizConfig.mode === 'months' &&
                      `Value/Code of ${currentQuestion.name}-${currentQuestion.num}?`}
                    {quizConfig.mode === 'days' &&
                      `Value/Code of ${getOrdinal(currentQuestion.day)} day?`}
                  </h2>

                  {hintPopup && (
                    <div className="mt-5 bg-[#FFF9E6] border-2 border-[#FCAF17] text-[#B87A00] px-5 py-2.5 rounded-2xl font-extrabold text-xl shadow-md animate-bounce">
                      💡 {hintPopup}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* ANSWER INPUT AREA */}
            <div className="w-full mt-4">
              {(quizConfig.type === 'peg' ||
                (quizConfig.type === 'presidents' && quizConfig.mode === 'medium') ||
                quizConfig.type === 'human-calendar') && (
                <form
                  onSubmit={
                    quizConfig.type === 'peg'
                      ? handlePegSubmit
                      : quizConfig.type === 'presidents'
                      ? handlePresidentsMediumSubmit
                      : handleHumanCalendarSubmit
                  }
                  className="flex flex-col gap-3 w-full max-w-lg mx-auto"
                >
                  <input
                    type={
                      quizConfig.type === 'peg' ||
                      (quizConfig.type === 'human-calendar' && quizConfig.mode !== 'centuries')
                        ? 'number'
                        : 'text'
                    }
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={
                      quizConfig.type === 'peg'
                        ? 'Type number...'
                        : quizConfig.type === 'presidents'
                        ? 'Type President Name...'
                        : quizConfig.mode === 'centuries'
                        ? 'Type code (e.g. -2, +1)...'
                        : 'Type value (0-6)...'
                    }
                    className="w-full text-center text-2xl md:text-3xl font-bold text-[#3B2667] border-2 border-[#845BA6]/40 rounded-2xl py-4 px-6 focus:outline-none focus:border-[#27AAE1] focus:bg-[#EEF9FD] transition-all bg-white"
                    autoFocus
                    disabled={flashState !== null}
                  />
                  <button
                    type="submit"
                    disabled={flashState !== null || !inputValue.trim()}
                    className="w-full bg-[#583F99] hover:bg-[#4B3485] disabled:bg-gray-300 text-white font-black text-2xl py-4 rounded-2xl border-b-8 border-[#3B2667] disabled:border-gray-400 active:border-b-0 active:mt-[8px] transition-all uppercase tracking-wider"
                  >
                    Check
                  </button>
                </form>
              )}

              {quizConfig.type === 'presidents' && quizConfig.mode === 'easy' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
                  {currentOptions.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handlePresidentsEasySubmit(opt)}
                      disabled={flashState !== null}
                      className="bg-white hover:bg-[#EEF9FD] text-[#583F99] border-2 border-[#27AAE1]/40 font-extrabold text-xl py-4 px-4 rounded-2xl border-b-8 border-b-[#27AAE1]/50 active:border-b-2 transition-all shadow-sm"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {quizConfig.type === 'presidents' && quizConfig.mode === 'hard' && (
                <form
                  onSubmit={handlePresidentsHardSubmit}
                  className="flex flex-col gap-3 w-full max-w-lg mx-auto"
                >
                  <div className="flex gap-2">
                    <input
                      type="number"
                      ref={orderRef}
                      placeholder="Order #"
                      value={inputOrder}
                      onChange={(e) => setInputOrder(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight' || e.key === 'Enter') {
                          if (!inputValue.trim()) {
                            e.preventDefault();
                            nameRef.current?.focus();
                          }
                        }
                      }}
                      className="w-1/3 text-center text-xl font-bold text-[#3B2667] border-2 border-[#845BA6]/40 rounded-2xl py-4 px-2 focus:outline-none focus:border-[#27AAE1] bg-white"
                      disabled={flashState !== null}
                      autoFocus
                    />
                    <input
                      type="text"
                      ref={nameRef}
                      placeholder="President's Name"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowLeft' && !inputValue) orderRef.current?.focus();
                      }}
                      className="w-2/3 text-center text-xl font-bold text-[#3B2667] border-2 border-[#845BA6]/40 rounded-2xl py-4 px-4 focus:outline-none focus:border-[#27AAE1] bg-white"
                      disabled={flashState !== null}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={flashState !== null || !inputValue.trim() || !inputOrder.trim()}
                    className="w-full bg-[#583F99] hover:bg-[#4B3485] disabled:bg-gray-300 text-white font-black text-2xl py-4 rounded-2xl border-b-8 border-[#3B2667] disabled:border-gray-400 active:border-b-0 active:mt-[8px] transition-all uppercase tracking-wider"
                  >
                    Submit
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}