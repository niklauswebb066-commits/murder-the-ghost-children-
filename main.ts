sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(2)
    pizza.setPosition(randint(0, scene.screenWidth()), randint(0, scene.screenHeight()))
    info.startCountdown(10)
})
let pizza: Sprite = null
scene.setBackgroundColor(2)
let mySprite = sprites.create(img`
    . . . . c c c b b b b b . . . . 
    . . c c b 4 4 4 4 4 4 b b b . . 
    . c c 4 4 4 4 4 5 4 4 4 4 b c . 
    . e 4 4 4 4 4 4 4 4 4 5 4 4 e . 
    e b 4 5 4 4 5 4 4 4 4 4 4 4 b c 
    e b 4 4 4 4 4 4 4 4 4 4 5 4 4 e 
    e b b 4 4 4 4 4 4 4 4 4 4 4 b e 
    . e b 4 4 4 4 4 5 4 4 4 4 b e . 
    8 7 e e b 4 4 4 4 4 4 b e e 6 8 
    8 7 2 e e e e e e e e 1 e 2 7 8 
    e 6 1 1 2 1 2 2 2 1 2 2 1 6 c e 
    e c 6 2 1 6 2 1 7 2 1 2 6 1 2 e 
    e b e 2 8 1 1 2 8 c 2 1 8 2 2 e 
    e e b 2 1 2 2 1 2 e 2 c e 1 e e 
    . e e 2 2 2 2 4 4 4 2 4 4 e e . 
    . . . 2 c 2 c c e e 2 e e . . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite)
pizza = sprites.create(img`
    . . . . f f f f f f f f . . . . 
    . . f f 1 1 1 1 1 1 1 1 f f . . 
    . f 1 1 1 1 1 1 1 1 1 1 1 1 f . 
    . f 1 1 1 1 1 1 1 1 1 1 1 1 f . 
    f 1 1 1 1 1 1 1 1 1 1 1 1 1 1 f 
    f 1 1 9 f f 1 1 1 1 f f 9 1 1 f 
    f 1 1 9 9 1 1 1 1 1 1 9 9 1 1 f 
    f 1 1 9 9 1 1 1 1 1 1 9 9 1 1 f 
    f 1 1 9 9 f f f f f f 9 9 1 1 f 
    f 1 1 9 9 f c c c c f 9 9 1 1 f 
    f 1 1 9 9 f b b b b f 9 9 1 1 f 
    f 1 1 9 9 f b b b b f 9 9 1 1 f 
    . f 1 9 9 f f f f f f 9 9 1 f . 
    . f 1 9 9 1 1 1 1 1 1 9 9 1 f . 
    . . f f 9 1 1 1 1 1 1 9 f f . . 
    . . . f f f f f f f f f f . . . 
    `, SpriteKind.Food)
