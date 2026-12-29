## What I wanted to understand {#goal}

This project was a way to try **multiplayer networking**. Pool is a good fit for practice: only one person shoots at a time, but the balls keep colliding, so a tiny difference between the two screens grows larger with every hit.

I also set one condition: no game server. The whole thing is a static web page, and the two browsers connect directly to each other.

## Architecture {#architecture}

The code has three layers. The first two never touch the screen, so they can be tested directly in Node.js:

| File | Responsible for |
| --- | --- |
| `engine.js` | Physics simulation and 8-ball rules |
| `session.js` | Turn flow and synchronisation |
| `game.js` | Drawing, controls, sound and the connection |

Matching two players uses PeerJS's public server to exchange connection details. Once they are connected, game data travels directly between the browsers.

![The challenger sends the cue ball velocity, both sides simulate it, then the host judges the result and sends back the full table](/images/articles/pool-sync.en.svg)

## Key techniques {#key}

### Send the shot, not every ball position {#send-shot}

A shot sends only the velocity of the cue ball, and each side works out the animation itself. Very little data is needed, and the person shooting sees the balls move immediately instead of waiting for a reply.

For both sides to get the same result, the physics has to use a **fixed time step**. Whether the screen runs at 60 Hz or 144 Hz, every step is 1/480 of a second:

```js
this.acc += Math.min(dt, 0.05);
while (this.acc >= E.STEP && s.moving) {
  E.step(s, E.STEP);
  this.acc -= E.STEP;
}
```

### The host has the final say {#host-authority}

Even when both sides are almost identical, someone has to decide. After every shot, the host judges pots, fouls and wins, then sends the full table for the other side to apply.

The host also checks what the other player does. If they shoot out of turn, the host ignores it and sends the correct table again:

```js
case 'shot':
  if (s.turn !== opp || s.moving || s.winner !== null || s.ballInHand) {
    this._resync();
    return;
  }
```

This design cannot stop a host who modifies their own copy of the game. Preventing that would take a server neither player controls.

## Problems along the way {#problems}

### The opponent joined, but the host did nothing {#missed-open}

**Cause**: the host is the side being connected to, and the connection was often already open before the code started listening for the `open` event. Once that event was missed, the game never started.

**Fix**: check whether the connection is already open before deciding to wait for the event. The other side also says hello after connecting, which asks the host to send the opening table again.

```js
if (c.open) onOpen();
else c.on('open', onOpen);
```

### Sometimes it connected, sometimes it didn't {#flaky-connection}

There was no single cause, and it took several changes:

1. **The room wasn't visible yet**: if the room can't be found, wait briefly and retry instead of showing an error.
2. **The host held on to an old connection**: before the game starts, switch to the newest one.
3. **The timeout was too short**: it originally gave up after 7 seconds, cutting off slower connections just before they succeeded. It is now 15 seconds.
4. **Strict networks**: some networks don't let two devices connect directly and need a TURN server to relay the data. The code supports this, but it requires a separate API key.

## Results and limits {#results}

- It works on phones and computers. Send a friend the invite code or link to play.
- The engine and the sync logic have automated tests, including 400 random shots, a check that two copies of the same table give identical results, and rejection of illegal shots.
- The live version has no TURN server configured, so it may still fail on stricter networks such as some campuses and dormitories.
- If the host closes the page, the match ends.
