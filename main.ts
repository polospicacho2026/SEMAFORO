basic.showLeds(`
    . . . . .
    . . . . .
    . . . . .
    . . . . .
    . . . . .
    `)
basic.showIcon(IconNames.Heart)
basic.forever(function () {
    PlanetX_Display.ledBrightness(PlanetX_Display.DigitalRJPin.J1, true)
    PlanetX_Display.ledBrightness(PlanetX_Display.DigitalRJPin.J1, false)
    basic.pause(100)
    PlanetX_Display.ledBrightness(PlanetX_Display.DigitalRJPin.J2, true)
    PlanetX_Display.ledBrightness(PlanetX_Display.DigitalRJPin.J2, false)
    basic.pause(100)
    PlanetX_Display.ledBrightness(PlanetX_Display.DigitalRJPin.J3, true)
    PlanetX_Display.ledBrightness(PlanetX_Display.DigitalRJPin.J3, false)
})
