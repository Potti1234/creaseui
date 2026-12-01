import { Mount } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { HtmlScene } from '@effect/ui/html/testing'
import { Slider } from '@effect/ui-kit'
import { Effect, Stream } from 'effect'

// HtmlScene matches an issued mount by name. Supply the values the pointer
// stream would send after grabbing a thumb and moving it in one event.
const TrackPointer = Mount.makeStream(
  'TrackPointer',
  { args: {} },
  () => Stream.empty,
)

for (const [index, fraction, expected] of [
  [0, 0.9, [20, 70, 90]],
  [2, 0, [0, 10, 20]],
]) {
  await Effect.runPromise(
    Effect.scoped(
      Effect.gen(function* () {
        const scene = yield* HtmlScene.make(
          Slider,
          { value: [10, 20, 70], thumbCollisionBehavior: 'swap' },
          { elements: Html, view: (slider, h) => slider.control(h.div) },
        )
        scene
          .mounted(TrackPointer, {
            _tag: 'PressedPointer',
            index,
            fraction: [0.1, 0.2, 0.7][index],
            onThumb: true,
          })
          .mounted(TrackPointer, { _tag: 'MovedPointer', fraction })
          .emitted({ _tag: 'Moved', value: expected })
          .mounted(TrackPointer, { _tag: 'ReleasedPointer' })
          .emitted({ _tag: 'Committed', value: expected })
      }),
    ),
  )
}

console.log('Slider swapped across two thumbs in both directions')
