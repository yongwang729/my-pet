input.onButtonPressed(Button.A, function () {
    timer = 0
    for (let index = 0; index < 5; index++) {
        basic.showLeds(`
            . # . # .
            . . . . .
            . # # # .
            # . . . #
            . # # # .
            `)
        basic.pause(100)
        basic.showLeds(`
            . . . . .
            . # . # .
            . . . . .
            . # # # .
            . . . . .
            `)
    }
    basic.showIcon(IconNames.Happy)
    basic.pause(5000)
    basic.showLeds(`
        . . . . .
        . # . # .
        . . . . .
        . # # # .
        . . . . .
        `)
})
input.onButtonPressed(Button.AB, function () {
    basic.pause(120000)
    basic.showLeds(`
        . . . . .
        . # . # .
        . . . . .
        . # # # .
        . . . . .
        `)
})
input.onButtonPressed(Button.B, function () {
    timer = 0
    basic.showIcon(IconNames.Asleep)
})
input.onGesture(Gesture.Shake, function () {
    timer = 0
    basic.showLeds(`
        . . . . .
        . # . # .
        . . . . .
        . # # # .
        . . . . .
        `)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    timer = 0
    basic.showLeds(`
        . . . . #
        . . . # .
        . # . . #
        # . # . .
        . # . . .
        `)
    basic.pause(5000)
    basic.showLeds(`
        . . . . .
        . # . # .
        . . . . .
        . # # # .
        . . . . .
        `)
})
let timer = 0
basic.showLeds(`
    . . . . .
    . # . # .
    . . . . .
    . # # # .
    . . . . .
    `)
basic.forever(function () {
    basic.pause(1000)
    timer += 1
    if (timer == 50) {
        basic.showIcon(IconNames.Sad)
    }
    if (timer == 60) {
        basic.showIcon(IconNames.Asleep)
    }
})
