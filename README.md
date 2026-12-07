# GECK REKT Website

Standalone landing page for GECK REKT.

## Card maker

Open `/card-maker/` on the development server to create the site's red gameplay
cards. Choose one of six presets, edit the header and body, and adjust margins,
typography, colors, rotation, and PNG resolution. Exports can have a transparent
background. Settings are saved in this browser. The tool is also included in the
production build, without a link in the public navigation.

## Development

All redirect pages and the join page's Steam link include `utm_medium=website`.
Steam links retain their route-specific `utm_source`; social redirects use
`utm_source=geckrekt`. These tags are also present in no-JavaScript fallback links.

The join page includes a Steam wishlist link with `utm_source=join` by default,
preserving incoming `utm_*` parameters while setting `utm_medium=website`.
To redirect all `/join/` visitors straight
to Steam, enable `joinRedirectToSteam` in `public/join/index.html` and redeploy.
This switch is off by default so the join page remains visible.

## Steam QR link

The printed QR destination `https://geckrekt.com/steamqr1` redirects to the live Steam page:
`https://store.steampowered.com/app/5385750/Geck_REKT/?utm_source=steamqr1`.
`steamPageLive` is enabled in `public/steamqr1/index.html`; the no-JavaScript
refresh and fallback link use the same Steam URL and UTM source.

## Development

```sh
npm install
npm run serve
```

## Production build

```sh
npm run build
```

## Press kit

The static press page is at `/press/`, with site previews in `public/press/assets`.
Drive download links are set directly in `public/press/index.html`, including item-specific
logo, capsule, and music links and folders for screenshots, clips, and reactions.
Update those URLs if items are moved to a different Drive collection.
Image previews open locally in a new tab. Music usage terms are linked beside the tracks.
Keep full-resolution screenshots and artwork, clean footage, and original reaction
PNGs in Drive. The website uses smaller previews. The page is copied into `dist/press/`
by the existing production build.

The four featured footage previews use VP9 WebM at 1280px wide / 30fps, with
individual WebP posters in `public/press/assets`. Full-quality MP4 downloads
remain in Drive. The featured clips include Playing Dangerous Catch.

The quick-access panel above game facts links to all downloads and page sections.
The tongue tug-of-war preview starts at 00:11 of the original TongueStruggle.mp4.

The vertical camera section at `/press/#vertical-camera` features three 540x960,
30fps VP9 WebM previews with WebP posters. Source footage comes from
`VerticalNov` (ForestFight, RocketKill_ToungeFight, and JukeIntoMeteor).
These compact local downloads are previews, not full-resolution originals.

Recommended additional vertical kit clips: PunchTongueVote (rule voting),
WeaponRainBarrelExplosion (modifier chaos), and SpikeKill_Dodges (movement and hazards).
Feature ForestFight, RocketKill_ToungeFight, and JukeIntoMeteor on the page.
Keep long uncut sessions as optional B-roll rather than featured previews.

Vertical kit selection (original MP4s for Drive; only three WebM previews on the page):
ForestFight, RocketKill_ToungeFight, JukeIntoMeteor, PunchTongueVote,
WeaponRainBarrelExplosion, SpikeKill_Dodges, RocketBarrelBlock,
ThrowBlock_RocketBlock, BarrleKill_BlockedByBarrel, Disrespectful Punch Kill,
Forgot to Throw, and Tongues_Dogdes.

Vertical MP4 Drive folder: https://drive.google.com/drive/folders/1VNLeeDV2tqO0VGLY98e43vLcKU-xU8b3
The page links the folder in shortcuts, kit contents, and the vertical section;
featured WebM players link to their corresponding MP4 files on Drive.
