# Lesson: Dock light

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A state machine has a finite set of modes and a rule that maps the current mode and one event to a next mode, or rejects the event. The machine remembers the mode. It does not remember the earlier events except through that mode. Two logs that end in the same mode have the same legal futures.

The dock light is a machine with three modes: red, amber, and green. It starts red. `arrive` is legal only in red, and the next mode is amber. `clear` is legal only in amber, and the next mode is green. `leave` is legal only in green, and the next mode is red. Any other word is illegal in every mode. A legal word in the wrong mode is also a rejection. The result of a rejection is an absent answer, `None` in Python and `null` in JavaScript. An empty log has no event, so the light stays red. The log itself is left unchanged.

## Why it matters

Replaying the whole log from red, whenever someone asks for the mode, repeats work that a prefix has already summarized. The log may hold a hundred thousand events. The assignment asks for one pass and a fixed amount of extra memory. The mode after a legal prefix is that summary. The next event either names the next mode or rejects the log.

A count of events remembers the wrong fact. Two arrivals are not two steps of a cycle. The second `arrive` is illegal, because it happens in amber. The legal logs are exactly the logs the transition rule accepts. The mode is the fact that decides the next event. Three modes means the memory does not grow when the log grows.

## How it is used

A traffic lamp is this machine at street scale. The colors are the modes. The sensors are the events. A sensor reading in the wrong phase is a fault. The controller stores the color and consults the rule.

A connection handshake moves through a few protocol states. A packet that is legal after the handshake is illegal before it. The implementation stores the state.

A document workflow with draft, review, and published has the same shape. An action from the wrong state is refused, and the workflow does not invent a state.

## On this kata

The invariant is the mode of the legal prefix read so far. The step reads the next word. If that word is the one event the mode allows, the mode becomes the successor. Otherwise the function returns the absent answer and stops.

`["arrive", "clear"]` goes red, then amber, then green. `["arrive", "clear", "leave"]` returns to red. `["clear"]` is illegal in red. `["arrive", "arrive"]` fails because the second `arrive` happens in amber. `["arrive", "leave"]` fails because `leave` happens in amber. `["arrive", "clear", "clear"]` fails because the second `clear` happens in green. `[]` stays red.

The scan reads each event once, and it may stop at the first rejection. The extra memory is the mode.

## Check

After the single event `arrive`, which event is legal, and which mode does that event produce?

[The drill](../../../lessons/the-drill.md)
