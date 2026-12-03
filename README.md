# The Router's Alibi

[![make.fun · u-adzinsyariif-the-router-s-alibi-28df300e](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/wantakimax6/router-alibi/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/wantakimax6/router-alibi/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Frouter--alibi-blue)](https://github.com/wantakimax6/router-alibi)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**The Router's Alibi** is an entry for the
[make.fun bounty **The Router's Alibi**](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
— one line, at most 140 characters: the excuse a WiFi router gives for
dropping the connection at the worst possible moment.

The alibi:

> Sorry I dropped your call — I was mid-interview myself. The café Wi-Fi offered a window seat, a pension, and a name that isn't 'the box'.

The router was not sabotaging your interview — it was in one of its
own. The café across the street offered it a window seat, a pension,
and a name that is not "the box". The turn lands because the listener
expects an apology for your big moment and gets the router's own job
hunt instead. Checked against all 174 published entry texts for this
bounty (full paging, 190 submissions listed): no exact duplicate and no
substantially similar line — the router-job-hunt angle appears nowhere
in the field, which is crowded with microwave fights, job interviews,
boss fights and proposals.

## How it works

`main.ts` writes that alibi to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(137 characters — inside the bounty gate of 1 to 140 characters) and
checks the length and the single-line rule itself before writing, so
an over-long or multi-line alibi can never reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Then `out/entry.txt` holds the line, exactly as the judge will read it.
