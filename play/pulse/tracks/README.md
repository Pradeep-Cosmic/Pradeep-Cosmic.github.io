# Pulse: your own music

Pulse makes a new disco song for every level by itself. To use real music for a level instead, put the audio file in this folder and add an entry to `tracks.json`:

```json
{
  "tracks": [
    { "level": 1, "src": "level1.mp3", "title": "My song", "bpm": 112, "offset": 0.42, "chart": "level1.json" }
  ]
}
```

- `src`: MP3 (or OGG/M4A). 44.1 kHz stereo, about 1 to 2 minutes; 192 kbps is plenty.
- `bpm` and `offset`: the tempo, and the time in seconds of the first beat. Used to place notes when there is no chart.
- `chart` (optional): the notes to play, so the keys match the melody:

```json
{ "notes": [ { "t": 2.50, "key": "C" }, { "t": 3.04, "key": "E", "d": 0.5 } ] }
```

`t` is seconds from the start of the file, `key` is a note name (C D E F G A B), `d` is how long to hold it (0 for a tap).
Levels without an entry keep the generated songs.
