
//Create custom rectangle
function CreateRect(x, y, w, h, color, transparency = 1, rounded = false)
{
    _tempShape = new PIXI.Graphics();
    _tempShape.beginFill(color, transparency);
    if(rounded)
        _tempShape.drawRoundedRect(x, y, w, h, ROUNDED_CORNER);
    else
        _tempShape.drawRect(x, y, w, h);

    return _tempShape;
}

//Create custom text
function Text(text, pos, const_value, offset = 0, uniquePos = false, x=null,y=null)
{
    _tempText = new PIXI.Text(text, style);
    if(!uniquePos)
    {
        _tempText.x = Math.round((pos.width - _tempText.width) / 2);
        _tempText.y = offset + Math.round((const_value - _tempText.height) / 2);
    }
    else
    {
        _tempText.x = x;
        _tempText.y = y;
        _tempText.anchor.x = 1;
    }
    pos.addChild(_tempText);
    return _tempText;
}

//Create custom button
function CreateButton(x, y, w, h, color, transparency = 1, reels)
{
    _tempShape = new PIXI.Graphics();
    _tempShape.beginFill(color, transparency);
    _tempShape.drawRoundedRect(x, y, w, h, ROUNDED_CORNER);
    
    // Set the interactivity.
    _tempShape.interactive = true;
    _tempShape.buttonMode = true;
    _tempShape.addListener('pointerdown', () => {
            startPlay(reels);
    });
    return _tempShape;
}

// Function to start playing.
function startPlay(reels) {
    if (RUNNING) return;
    if (BALANCE <= 0) return;
    RUNNING = true;
    if(!START) START = true;
    BALANCE -= SPINFEE;
    updateBalance();
    for (let i = 0; i < reels.length; i++) {
        const r = reels[i];
        const extra = Math.floor(Math.random() * 3);
        const target = r.position + 10 + i * 5 + extra;
        
        //const time = (SPIN_SPEED + i) + (SPIN_SPEED * i); //for 3 seconds reel spinning in total, set SPIN_SPEED to 1500 for total 3 seconds
        const time = (SPIN_SPEED) + (DELAYBETWEENREELS * i); //for 3 seconds for the 1st reel. (set SPIN_SPEED to 4500 for 3 seconds wait time)
                                                            //the rest depends on the DELAYBETWEENREELS parameter

        tweenTo(r, 'position', target, time, backout(0.3), null, i === reels.length - 1 ? reelsComplete : null);
    }
    
}

// Reels done handler.
function reelsComplete() {
    RUNNING = false;
}

//tween
const tweening = [];
function tweenTo(object, property, target, time, easing, onchange, oncomplete) {
    const tween = {
        object,
        property,
        propertyBeginValue: object[property],
        target,
        easing,
        time,
        change: onchange,
        complete: oncomplete,
        start: Date.now(),
    };

    tweening.push(tween);
    return tween;
}

//lerp
function lerp(a1, a2, t) {
    return a1 * (1 - t) + a2 * t;
}

//rollback to the actual position (for a smoother/cool looking animation)
function backout(amount) {
    return (t) => (--t * t * ((amount + 1) * t + amount) + 1);
}

//when we hit the jackpot
function winPrize()
{
    BALANCE += PRIZE;
    updateBalance();
}

//update our money text on the UI
function updateBalance()
{
    balanceAmountText.text = BALANCE;
}
