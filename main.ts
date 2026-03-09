function Pedestrians () {
    basic.pause(100)
    basic.showArrow(ArrowNames.West)
    basic.pause(10000)
    for (let index = 0; index < 5; index++) {
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        basic.pause(10)
    }
}
function Car_stop () {
    basic.pause(5000)
    robotbit.rgb().clear()
    robotbit.rgb().setPixelColor(1, neopixel.colors(NeoPixelColors.Yellow))
    robotbit.rgb().show()
    basic.pause(2000)
    robotbit.rgb().clear()
    robotbit.rgb().setPixelColor(0, neopixel.colors(NeoPixelColors.Red))
    robotbit.rgb().show()
}
function car_go () {
    robotbit.rgb().clear()
    robotbit.rgb().setPixelColor(0, neopixel.colors(NeoPixelColors.Red))
    robotbit.rgb().setPixelColor(1, neopixel.colors(NeoPixelColors.Yellow))
    robotbit.rgb().show()
    basic.pause(2000)
    robotbit.rgb().clear()
    robotbit.rgb().setPixelColor(2, neopixel.colors(NeoPixelColors.Green))
    robotbit.rgb().show()
}
basic.showIcon(IconNames.No)
robotbit.rgb().setBrightness(255)
robotbit.rgb().setPixelColor(2, neopixel.colors(NeoPixelColors.Green))
robotbit.rgb().show()
