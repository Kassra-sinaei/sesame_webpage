# SESAME-3D project page

Static page for GitHub Pages (no build step). `index.html` is the page; styles and scripts are in `static/`.

Publish: push this folder to a repository (for example `sesame3d`), then Settings > Pages > Deploy from branch `main`, folder `/ (root)`. The page is then at `https://<user>.github.io/sesame3d/`.

Before publishing after the review: replace "Anonymous Authors" and "Under review" in the title block, the BibTeX entry, and the `#` links of the Paper, Code and arXiv buttons.

Branch `review-small`: the review copy, with videos re-encoded at 854 px width (CRF 33; method animations at 1280 px, CRF 30) to fit the 60 MB limit of Anonymous GitHub, and without the narrated video.

Media:
- `static/videos/method`: the method animations of the submission video.
- `static/videos/sim/table2`, `sim/table3`: replays of counted Table II and Table III runs (sesame_lite, `website/videos`).
- `static/videos/sim/earlier`, `sim/whole_mission.mp4`: source clips of the submission video (`~/Documents/Chewy/video_clips`), from an earlier evaluation round; `sim/hydra_scene_graph.mp4`: the Hydra scene graph of one kitchen.
- `static/videos/hw`: raw hardware recordings with the filter (third-person phone video and head camera), at 4x speed.
