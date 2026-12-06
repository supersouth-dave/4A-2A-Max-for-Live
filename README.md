# 4A-2A Studio for Max for Live
![4A-2A Max for Live Device](download.png)

### Light Mode
![Light Mode](Light%20%20Mode%20.png)

### Dark Mode
![Dark Mode](Dark%20Mode%20.png)


A stereo audio effect with linked Peak Reduction controls, Comp and Limit modes, and Harmonic Drive. Select Wrecked White to see the PCB spark animation respond to the gain-reduction needle.

## Install and build

Drag the root .amxd onto an audio track in Ableton Live with Max for Live. To edit the device, open the .maxpat in src with its JavaScript and PNG dependencies alongside it. The patch contains the editable gen~ audio processor.

Run `node build.cjs` from the repository root to package the current source. The standalone device is written to build/. The script verifies every embedded file. It uses Node.js built-in modules.

## Credits and licensing

The compressor is adapted from 4A-2A version 1.1.0 by Chin-Yun Yu and György Fazekas. The covered source and its modifications are available in src under the Mozilla Public License 2.0. Keep the license and notices with distributions and provide this corresponding source to recipients. [Original 4A-2A](https://github.com/aim-qmul/4a2a) · [License](LICENSE.txt)

## Artwork provenance

The PCB composite incorporates L20_3.jpg. The eight spark frames derive from fire-happy.gif, and the dial uses the supplied Minimoog-style filmstrip. These inputs have no verified redistribution license on file. Confirm permission for both source and embedded copies, or replace the affected artwork and rebuild before a public release. The chipped panel and meter use artwork from the device design sessions.
