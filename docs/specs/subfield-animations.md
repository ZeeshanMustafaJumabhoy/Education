# Sub field animations

Status: approved and built for all 38 sub fields.

## Goal
A visitor sees, in under 10 seconds, what people in a sub field do.

## Behaviour
- Opens over the sub field page the first time that page is visited on a device, after the welcome form.
- Scene runs about 8 seconds, with three short captions and a three-part progress bar. "Continue" or Escape closes it at any time.
- "Watch what they do" on the page plays it again; "Replay" restarts it.
- Reduced motion or "Pause animations": it does not open by itself, and shows a still picture with all captions.
- A new sub field shows no clip until a scene is added in `src/components/clips/`.

## Build
Drawn in code (SVG and CSS): no video files, no new dependency. Seen pages are kept on the device (`game:clip:<field>/<sub field>`); nothing is sent to a server.

## Checks
Fits 320px to desktop and a landscape phone; keyboard usable; no sideways scroll; existing tests pass.
