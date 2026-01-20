const app = new PIXI.Application({
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor: BACKGROUNDCOLOR });


document.body.appendChild(app.view);

//load pngs
app.loader
    .add('banana', 'imgs/banana.png')
    .add('lemon', 'imgs/lemon.png')
    .add('cherry', 'imgs/cherry.png')
    .add('strawberry', 'imgs/strawberry.png')
    .add('orange', 'imgs/orange.png')
    .add('berry', 'imgs/berry.png')
    .add('watermelon', 'imgs/watermelon.png')
    .load(onAssetsLoaded);

function onAssetsLoaded() {
    const slotTextures = [
        PIXI.Texture.from('banana'),
        PIXI.Texture.from('lemon'),
        PIXI.Texture.from('cherry'),
        PIXI.Texture.from('strawberry'),
        PIXI.Texture.from('orange'),
        PIXI.Texture.from('berry'),
        PIXI.Texture.from('watermelon'),
    ];


    //create 3 reels
    const reels = [];
    const reelContainer = new PIXI.Container();
    for (let i = 0; i < 3; i++) {
        const _reel = new PIXI.Container();
        _reel.x = i * REEL_WIDTH
        _reel.y = ContainerHeight + 30
        reelContainer.addChild(_reel);

        const reel = {
            symbols: [],
            position: 0,
            previousPosition: 0,
        };
        

        // Add the fruits
        for (let j = 0; j < slotTextures.length; j++) {
            const symbol = new PIXI.Sprite(slotTextures[j]);
            reel.symbols.push(symbol);
            _reel.addChild(symbol);
        }
        reels.push(reel);
    }

    //first tween to mix the reels randomly before the game
    for (let i = 0; i < reels.length; i++) {
        const r = reels[i];
        const extra = Math.floor(Math.random() * 3);
        const target = r.position + 10 + i * 5 + extra;
        const time = 0;
        tweenTo(r, 'position', target, time, backout(0), null, i === reels.length - 1 ? reelsComplete : null);
    }


    app.stage.addChild(reelContainer);

    //UI
    const top = CreateRect(0, 0, app.screen.width, ContainerHeight, PANELCOLOR);
    const prizePanel = CreateRect(10, app.screen.height - 90, 155, 40, BUTTONCOLOR);
    const balancePanel = CreateRect(10, app.screen.height - 45, 155, 40, BUTTONCOLOR);
    const bottom = CreateRect(0, app.screen.height - 100, app.screen.width, 100, PANELCOLOR);
    const button = CreateButton(app.screen.width - (ContainerWidth * 2) - 10, app.screen.height - ContainerWidth - 10, ContainerWidth * 2, ContainerHeight, BUTTONCOLOR, 1, reels);

    headerText = Text("SLOT CASE GAME", top, ContainerWidth);
    spinText = Text("Spin", button, ContainerWidth, app.screen.height - ContainerWidth, true, app.screen.width - ((ContainerWidth * 2) - 100),app.screen.height - (ContainerHeight - 20) - 12.5);
    prizeText = Text("Prize", prizePanel, 0, 0, true, 253,310);
    prizeAmountText = Text(PRIZE, balancePanel, 0, 0, true, 115,310);
    prizeTLText = Text("TL", prizePanel, 0, 0, true, 160,310);
    balanceText = Text("Balance", balancePanel, 0, 0, true, 300,355);
    balanceAmountText = Text(BALANCE, balancePanel, 0, 0, true, 115,355);
    balanceTLText = Text("TL", balancePanel, 0, 0, true, 160,355);
    
    
    app.stage.addChild(top);
    app.stage.addChild(bottom);
    app.stage.addChild(prizePanel);
    app.stage.addChild(balancePanel);
    app.stage.addChild(button);

    // Listen for animate update.
    app.ticker.add(() => {
    // Update the slots.
    for (let q = 0; q < reels.length; q++) {
        for (let x = 0; x < reels[q].symbols.length; x++) {
            const s = reels[q].symbols[x];
            s.y = ((reels[q].position + x) % reels[q].symbols.length) * SYMBOL_SIZE - SYMBOL_SIZE;
        }
    }
    

        const now = Date.now();
            const remove = [];
            for (let i = 0; i < tweening.length; i++) {
                const t = tweening[i];
                const phase = Math.min(1, (now - t.start) / t.time);
                t.object[t.property] = lerp(t.propertyBeginValue, t.target, t.easing(phase));
                
                
                
                if (t.change) t.change(t);
                if (phase === 1) {
                    t.object[t.property] = t.target;
                    if (t.complete)
                    {
                        
                        t.complete(t);
                        x = Math.floor(reels[0].position % reels[0].symbols.length);
                        y = Math.floor(reels[1].position % reels[1].symbols.length);
                        z = Math.floor(reels[2].position % reels[2].symbols.length);
                        if(START && x == y && y == z) winPrize();
                        
                    }
                    remove.push(t);
                    
                }
                
            }
            for (let i = 0; i < remove.length; i++) {
                tweening.splice(tweening.indexOf(remove[i]), 1);
            }
            
    });




}
