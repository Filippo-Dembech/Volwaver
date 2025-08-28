# Valwaver

<img src="public/volwave-intro-logo.png" width="500px"/>

## Purpose

Control your computer’s volume like a wave. Make your music or background series gently rise and fall, or instantly toggle it with the `Immediate` switch.

### Why

Humans quickly habituate to constant sounds, our brain filters them out, which can make music or background noise either distracting or fade into nothing. By automatically varying the volume in waves or sudden shifts, this app prevents auditory habituation, keeping the stimulus fresh and less intrusive for focus or relaxation.

## Install

Clone the repo

```bash
git clone https://github.com/Filippo-Dembech/Volwaver.git
cd Volwaver
```

Install dependencies

```bash
npm install
```

Start the app

```bash
npm run wave
```

This will:

- Start the server (`localhost:3000` port `8080`)
- Open the browser interface automatically

## Usage

### Wave Interface

The interface to define a volume wave appears like this:

![volwaver-interface](public/valwaver-interface.png)

- `min` - the minimum value the volume should reach (_from 0 to 100_)
- `max` - the maximum value the volume should reach (_from 0 to 100_)
- `stepTime` - time interval between volume changing steps (in _seconds_)
- `step` - how much the volume should increase/decrease per step

For example, let's imagine we insert the following values:

- `min = 10` -> the volume won’t go below 10%.
- `max = 60` -> the volume won’t go above 60%.
- `stepTime = 60` -> the volume changes every `60 s = 1 minute`.
- `step = 2` -> each change increases or decreases the volume by 2%.

How it behaves:

- Starting at 10%, the volume will rise by 2% every minute until it hits 60%.
- Then it will fall by 2% every minute until it reaches 10% again.
- This repeats, creating a slow wave that goes up and down between 10% and 60%, changing gradually every minute.

### Immediate Interface

By switching the `Immediate` flag the interface will change a bit:

![immediate-volwaver-interface](public/immediate-volwaver-interface.png)

- `min` - the minimum value the volume should reach (from 0 to 100)
- `max` - the maximum value the volume should reach (from 0 to 100)
- `interval` - the time it waits before immediately flipping from `min → max` or `max → min` (in _seconds_).

For example, let's imagine these were the inserted values:

- `min = 10` -> the volume won’t go below 10%.
- `max = 60` -> the volume won’t go above 60%.
- `interval = 60`

How it behaves:

- It starts by setting the volume to the minimum value, 20%
- It will hold the volume at 20% for the full 10 seconds
- After that, the volume will _instantly_ jump to the maximum value, 80%, and remain there for another 10 seconds
- This process repeats indefinitely: the volume instantly flips from 20% to 80%, then back to 20%, following the timing specified by interval.
