# Build Ventures social review

## What the first cuts exposed

**Reels.** On December 20, two cuts finish on the same launch. One sequence jumps between a boxing ring, industrial equipment, a cowboy and a rocket. The first two beats are a title card. The constant clock and simulated twelve-step counter compete with the action. The new cut starts on a moving image, follows a single subject, changes scale on the beat and holds the payoff. The closing card carries one line and the destination.

**Quote carousels.** Two of the three December 20 quotes repeated ideas from the reels. The random slide order could put a scripture reference on the wrong slide. The revised sequence anchors the reference to its quotation and ends on one action. The lead sequence reads “Builders from sea to shining sea.” Use a single thought across three slides and credit historical excerpts.

**Builder features.** The original design gave a second page number 150 pixels of horizontal space while text and captions competed for the bottom of the page. The new design gives the copy a full column, reverses the middle spread and measures lines after the fonts load. The new stories center on decisions, including how to test a radiation vest and how to move a rocket to the launchpad.

## Footage comparison

Each row shows nine samples from one reel, in order. The top three rows cover December 20 and the bottom three December 24. Both dates were run independently with empty history, 182 clips and 43 cached stills. These are real FFmpeg footage cuts without the Chromium layer. Title cards and non-footage segments are omitted. The two dates can share shots in this comparison because neither had the other's history.

### Before

![Original footage selections](before.jpg)

### After

![Revised footage selections](final.jpg)

## Verification and open work

- The offline simulation covers 366 days, nine posts per batch, distinct tracks, shot selection, event coverage and recuts. It uses a simulated complete library, plus a separate partial-cache test.
- The video pipeline passed a separate 1080 × 1920, 30 fps silent encode with a transparent test overlay. The 497 existing site tests and TypeScript passed.
- Chromium was denied launch on this Mac. The full branded comparisons and final typography still need a visual pass. The PR workflow renders them without publishing. The production build remains unverified.
- The bank has 32 reel hooks, 35 carousel sequences and 26 features. Three features per day exhaust the available stories in under nine days.

[Sources for new stories and copy corrections](../SOURCES.md)
