//colors
const PANELCOLOR = 0x5AD5FE;
const BACKGROUNDCOLOR = 0x27E4F4;
const TEXTCOLOR = 0x000000;
const BUTTONCOLOR = 0x3EF0DA;

//some extra stye things
const ROUNDED_CORNER = 25; //rounded corner adjustment
const PADDING = 20; //padding

//reel dimensions
const REEL_WIDTH = 225; 
const REEL_HEIGHT = 225;

//fruit png scaling
const SYMBOL_SIZE = 225;

//app dimensions
const SCREEN_WIDTH = 600; 
const SCREEN_HEIGHT = 400;

//some const variables for easier mathematical operations on UI adjustments
const ContainerWidth = 75; 
const ContainerHeight = 75;

const SPIN_SPEED = 4500; //1500 for 3 seconds for 3 reels in total with line 61 in function.js -- 4500 for 3 seconds for the first reel with the line 62 in functions.js
const DELAYBETWEENREELS = 1000; //the delay between the reels when they're about to stop, lower is faster

let RUNNING = false; //is spinning
let START = false; //just in case if the 3 reels would have the same values at the start, it will be ignored

let BALANCE = 1000; //our total money at the beginning
let PRIZE = 500; //the prize amount when we hit the jackpot
let SPINFEE = 10; //spin fee

// Add style
style = new PIXI.TextStyle({
    fontFamily: 'Arial',
    fontSize: 36,
    fill: TEXTCOLOR, // gradient
});
