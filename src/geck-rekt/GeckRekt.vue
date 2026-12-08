<template>
  <div class="game-page" id="top">
    <header class="game-header">
      <a class="wordmark" href="#top" aria-label="Geck REKT home">
        <img src="/geck-rekt/LogoBox.png" alt="">
        <span>Geck REKT</span>
      </a>
      <nav aria-label="Page navigation">
        <a href="#about">About</a>
        <a href="#media">Media</a>
        <a href="#community">Community</a>
        <a href="/press/">Press kit</a>
        <a class="nav-cta" href="https://store.steampowered.com/app/5385750/Geck_REKT/?utm_source=homepage&amp;utm_medium=website" target="_blank" rel="noopener noreferrer" @click="trackSocial('steam', 'header')"><img class="steam-icon" src="/social/steam.svg" alt="">Wishlist on Steam</a>
      </nav>
    </header>

    <main>
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow"><span></span>One hit. New rules. You decide.</p>
          <h1 id="hero-title" class="sr-only">Geck REKT</h1>
          <img class="hero-logo" src="/geck-rekt/LogoWide.png?v=ef7d11b3effd" alt="Geck REKT">
          <p class="hero-line">Guns, Tongues &amp; Glory.</p>
          <p class="hero-description">
            Geck REKT is a multiplayer party game starring heavily armed Gecks. One shot
            can end your round. Your tongue can disarm rivals, grab them, and fling them
            across the arena. Every few rounds, the whole lobby votes to change the rules.
          </p>
          <div class="platform-line" aria-label="Planned platforms">
            <span>Coming first to <strong>Steam</strong></span>
            <span>Consoles planned later</span>
          </div>
          <div class="hero-actions">
            <a class="button wishlist-button" href="https://store.steampowered.com/app/5385750/Geck_REKT/?utm_source=homepage&amp;utm_medium=website" target="_blank" rel="noopener noreferrer" @click="trackSocial('steam', 'hero')">Wishlist on Steam <img class="steam-icon" src="/social/steam.svg" alt=""></a>
            <a class="text-link" href="#media">Watch gameplay ↓</a>
          </div>
        </div>

        <div class="hero-art">
          <video
            autoplay
            muted
            loop
            playsinline
            poster="/geck-rekt/Voting_Stage.png"
            aria-label="Geck REKT gameplay featuring a one-hit kill"
            :class="{ 'focus-bottom': heroVideoFocusBottom }"
            @timeupdate="updateHeroVideoFocus"
          >
            <source src="/geck-rekt/Kill.webm" type="video/webm">
          </video>
          <span class="sticker" aria-hidden="true">IN<br>DEV</span>
          <span class="image-tag">ONE HIT. ONE KILL.</span>
        </div>
      </section>

      <div class="status-strip" aria-label="Game status">
        <span>In development</span><i>✦</i><span>Steam page live</span><i>✦</i><span>Wishlist now</span>
      </div>

      <section class="about section" id="about">
        <div class="section-label">01 / About</div>
        <div class="about-copy">
          <p class="kicker">Cute faces. Wild weapons. One hit. You’re out.</p>
          <h2>Vote. Adapt.<br>Wreck.</h2>
          <p>
            Bright arenas and colorful characters collide with lethal
            weapons and split second fights. Every shot matters. Between bursts of
            combat, the whole lobby votes on what happens next.
          </p>
          <p>
            Meteor showers? Only rocket launchers? Exploding bodies? The whole lobby votes
            on the next twist, then everyone has to survive it. Learn the new rules fast, or get rekt.
          </p>
          <p>
            Pick your Geck and make it your own. Character customization is planned
            for the full release, with hats, skin colors, and more ways to stand out
            in every match.
          </p>
        </div>
        <aside class="status-card">
          <p class="card-label">Game details</p>
          <div><span>Genre</span><strong>Party game</strong></div>
          <div><span>Combat</span><strong>One-hit kills</strong></div>
          <div><span>Tongue</span><strong>Disarm, grab &amp; fling</strong></div>
          <div><span>Customization</span><strong>Planned</strong></div>
          <div><span>Launch platform</span><strong>Steam</strong></div>
          <small>Console versions are planned for the future.</small>
        </aside>
      </section>

      <section class="gameplay-features section" aria-label="Gameplay features">
        <article class="gameplay-feature">
          <div class="gameplay-copy">
            <h2>Same couch. Or miles apart.</h2>
            <p>Bring 2–4 players together for couch or online multiplayer. Steal their
              guns, settle your disagreements, and give your friends something to shout about.</p>
          </div>
          <figure class="gameplay-clip">
            <video autoplay muted loop playsinline controls preload="metadata"
              aria-label="Geck REKT gameplay showing four Gecks fighting in a forest arena">
              <source src="/geck-rekt/ForestFight.webm" type="video/webm">
              <a href="/geck-rekt/ForestFight.webm">Watch the four-player forest fight</a>
            </video>
            <figcaption>2–4 players <span>Couch and online multiplayer</span></figcaption>
          </figure>
        </article>
        <article class="gameplay-feature gameplay-feature-reverse">
          <div class="gameplay-copy">
            <h2>Change the rules. Survive the consequences.</h2>
            <p>Every few rounds, vote on modifiers that shake up the fight. Meteor showers,
              exploding bodies, or nothing but rocket launchers. Pick your next problem
              and adapt fast, or get rekt.</p>
          </div>
          <figure class="gameplay-clip">
            <video autoplay muted loop playsinline controls preload="metadata"
              aria-label="Geck REKT gameplay showing a Meteor Shower vote followed by meteors hitting players">
              <source src="/geck-rekt/MeteorShowerVoteConsequenes.webm" type="video/webm">
              <a href="/geck-rekt/MeteorShowerVoteConsequenes.webm">Watch the Meteor Shower modifier clip</a>
            </video>
            <figcaption>Meteor Shower modifier <span>Work in progress</span></figcaption>
          </figure>
        </article>
        <article class="gameplay-feature">
          <div class="gameplay-copy">
            <h2>Win them over. Literally.</h2>
            <p>Your friends voted for something else? Pull them onto your choice with
              your tongue. Democracy takes a little persuasion.</p>
          </div>
          <figure class="gameplay-clip">
            <video autoplay muted loop playsinline controls preload="metadata"
              aria-label="Geck REKT voting gameplay showing a Geck pulling a friend onto their choice">
              <source src="/geck-rekt/VoteDisagreement.webm" type="video/webm">
              <a href="/geck-rekt/VoteDisagreement.webm">Watch the voting disagreement clip</a>
            </video>
            <figcaption>Voting disagreement <span>Work in progress</span></figcaption>
          </figure>
        </article>
        <article class="gameplay-feature gameplay-feature-reverse">
          <div class="gameplay-copy">
            <h2>Weaponize your tongue.</h2>
            <p>They grabbed the gun first? You’re still in the fight. Disarm them with a lick
            and fling them across the arena. A Geck is never out of tricks.</p>
          </div>
          <figure class="gameplay-clip">
            <video autoplay muted loop playsinline controls preload="metadata"
              aria-label="Geck REKT tongue combat in a tropical island arena">
              <source src="/geck-rekt/TongueKill.webm" type="video/webm">
              <a href="/geck-rekt/TongueKill.webm">Watch the tongue combat clip</a>
            </video>
            <figcaption>Tongue combat <span>Work in progress</span></figcaption>
          </figure>
        </article>
        <article class="gameplay-feature">
          <div class="gameplay-copy">
            <h2>Out of bullets? No worries.</h2>
            <p>Throw your gun at your friend and steal theirs. Who needs a reload
              when someone else brought the ammo?</p>
          </div>
          <figure class="gameplay-clip">
            <video autoplay muted loop playsinline controls preload="metadata"
              aria-label="Geck REKT gameplay showing an elimination with a thrown gun">
              <source src="/geck-rekt/ThrowKill.webm" type="video/webm">
              <a href="/geck-rekt/ThrowKill.webm">Watch the gun throw gameplay clip</a>
            </video>
            <figcaption>Gun throw elimination <span>Work in progress</span></figcaption>
          </figure>
        </article>
        <article class="gameplay-feature gameplay-feature-reverse">
          <div class="gameplay-copy">
            <h2>Make the arena your arsenal.</h2>
            <p>Grab rocks and barrels with your tongue and send them flying.
              Your next weapon could be sitting right beside you.</p>
          </div>
          <figure class="gameplay-clip">
            <video autoplay muted loop playsinline controls preload="metadata"
              aria-label="Geck REKT gameplay showing a barrel elimination">
              <source src="/geck-rekt/BarrleKill.webm" type="video/webm">
              <source src="/geck-rekt/BarrleKill.mp4" type="video/mp4">
              <a href="/geck-rekt/BarrleKill.webm">Watch the barrel gameplay clip</a>
            </video>
            <figcaption>Barrel elimination <span>Work in progress</span></figcaption>
          </figure>
        </article>
      </section>

      <section class="media section" id="media">
        <div class="section-heading">
          <div class="section-label">02 / Media</div>
          <h2>Chaos in<br>motion<span>.</span></h2>
        </div>
        <div class="media-grid">
          <article class="media-card feature">
            <div class="video-embed">
              <iframe
                src="https://www.youtube-nocookie.com/embed/fKN2s1GXaAs?rel=0"
                title="Geck REKT gameplay footage"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen
              ></iframe>
            </div>
            <p>Gameplay footage <em>Work in progress</em></p>
          </article>
          <article class="media-card">
            <a href="/press/assets/Forsest4PlayerFight.webp" target="_blank" rel="noopener noreferrer"><img class="media-image" src="/press/assets/Forsest4PlayerFight.webp" alt="Four Gecks battling among the forest arena ruins" loading="lazy"></a>
            <p>Forest arena <em>Fight among the ruins</em></p>
          </article>
          <article class="media-card">
            <a href="/press/assets/rocket-kill-tongue-punch.webp" target="_blank" rel="noopener noreferrer"><img class="media-image" src="/press/assets/rocket-kill-tongue-punch.webp" alt="A rocket explosion and tongue punch during an island arena fight" loading="lazy"></a>
            <p>Rockets &amp; tongues <em>Double the trouble</em></p>
          </article>
        </div>
        <div class="press-kit-callout">
          <div><p class="kicker">Press &amp; creators</p><p>Get screenshots, gameplay footage, logos, and music for your coverage.</p></div>
          <a class="button" href="/press/">Open press kit</a>
        </div>
      </section>

      <section class="community section" id="community" aria-labelledby="community-title">
        <div class="section-heading">
          <div class="section-label">03 / Community</div>
          <h2 id="community-title">Join the chaos.</h2>
        </div>
        <p class="community-intro">Find your next rivals on Discord, catch the latest gameplay, and follow what’s coming to Geck REKT.</p>
        <nav class="community-links" aria-label="Follow Geck REKT">
          <a class="community-link" href="https://store.steampowered.com/app/5385750/Geck_REKT/?utm_source=homepage&amp;utm_medium=website" target="_blank" rel="noopener noreferrer" @click="trackSocial('steam', 'community')">
            <img src="/social/steam.svg" alt=""><span><strong>Steam</strong><small>Wishlist Geck REKT</small></span><span class="community-arrow" aria-hidden="true">↗</span>
          </a>
          <a class="community-link community-discord" href="https://discord.gg/P74dmxKdWR" target="_blank" rel="noopener noreferrer" @click="trackSocial('discord', 'community')">
            <img src="/social/discord.svg" alt=""><span><strong>Discord</strong><small>Meet the community</small></span><span class="community-arrow" aria-hidden="true">↗</span>
          </a>
          <a class="community-link" href="/y" target="_blank" rel="noopener noreferrer" @click="trackSocial('youtube', 'community')">
            <img src="/social/youtube.svg" alt=""><span><strong>YouTube</strong><small>Watch the gameplay</small></span><span class="community-arrow" aria-hidden="true">↗</span>
          </a>
          <a class="community-link" href="/i" target="_blank" rel="noopener noreferrer" @click="trackSocial('instagram', 'community')">
            <img src="/social/instagram.svg" alt=""><span><strong>Instagram</strong><small>Follow the highlights</small></span><span class="community-arrow" aria-hidden="true">↗</span>
          </a>
          <a class="community-link" href="/t" target="_blank" rel="noopener noreferrer" @click="trackSocial('tiktok', 'community')">
            <img src="/social/tiktok.svg" alt=""><span><strong>TikTok</strong><small>Catch the chaos</small></span><span class="community-arrow" aria-hidden="true">↗</span>
          </a>
          <a class="community-link" href="https://x.com/GeckREKT" target="_blank" rel="noopener noreferrer" @click="trackSocial('x', 'community')">
            <img src="/social/x.svg" alt=""><span><strong>X</strong><small>Keep up with Geck REKT</small></span><span class="community-arrow" aria-hidden="true">↗</span>
          </a>
        </nav>
      </section>
      <section class="updates" id="updates">
        <div>
          <p class="kicker">Choose what reaches your inbox.</p>
          <h2>Stay in<br>the match.</h2>
        </div>
        <form
          id="sib-form"
          class="signup"
          method="POST"
          target="_blank"
          rel="noopener"
          action="https://311a400a.sibforms.com/serve/MUIFALXCq7slJlHUIT6HFMwEYF4Dg8HsmkPk0HS0AvCc8IISbt54At0dijzh1bIBxaRemPvz6G2NnRAMX9_Gh3LD6DpHZGXQtB8d7NjlL_gH1q6vXQwLqHQmswPdRJgEn4BAJogZiCCuq6FQxXJjnii1ON9PxdEgd99e2D9hCBOdhwRie7bKw_mBcjvzkW1DQH8oOY9U6ihEtoS4QA=="
          data-type="subscription"
          @submit="validateSignup"
        >
          <label for="email">Get only the Geck REKT news you care about.</label>
          <div class="input-row">
            <input id="email" v-model="email" type="email" name="EMAIL" autocomplete="email" placeholder="YOUR EMAIL ADDRESS" required>
          </div>
          <fieldset>
            <legend>Tell me about:</legend>
            <label class="interest"><input v-model="selectedInterests" type="checkbox" name="lists_28[]" value="5"><span>Playtests</span></label>
            <label class="interest"><input v-model="selectedInterests" type="checkbox" name="lists_28[]" value="6"><span>Tournaments &amp; events</span></label>
            <label class="interest"><input v-model="selectedInterests" type="checkbox" name="lists_28[]" value="7"><span>Release announcements</span></label>
            <label class="interest"><input v-model="selectedInterests" type="checkbox" name="lists_28[]" value="8"><span>Development updates</span></label>
          </fieldset>
          <input class="honeypot" type="text" name="email_address_check" value="" tabindex="-1" autocomplete="off" aria-hidden="true">
          <input type="hidden" name="locale" value="en">
          <button class="signup-button" type="submit">Join the list ↗</button>
          <p class="consent-note">By subscribing, you agree to receive the email updates selected above.</p>
          <p class="form-note" :class="formState" aria-live="polite">{{ formMessage }}</p>
        </form>
      </section>
    </main>

    <footer>
      <a href="/press/">Press kit</a>
      <span class="wordmark"><img src="/geck-rekt/LogoBox.png" alt=""><span>Geck REKT</span></span>
      <nav class="social-links" aria-label="Geck REKT social media">
        <a href="/y" target="_blank" rel="noopener noreferrer" aria-label="Geck REKT on YouTube" @click="trackSocial('youtube')"><img src="/social/youtube.svg" alt=""><span class="sr-only">YouTube</span></a>
        <a href="/i" target="_blank" rel="noopener noreferrer" aria-label="Geck REKT on Instagram" @click="trackSocial('instagram')"><img src="/social/instagram.svg" alt=""><span class="sr-only">Instagram</span></a>
        <a href="/t" target="_blank" rel="noopener noreferrer" aria-label="Geck REKT on TikTok" @click="trackSocial('tiktok')"><img src="/social/tiktok.svg" alt=""><span class="sr-only">TikTok</span></a>
        <a href="https://discord.gg/P74dmxKdWR" target="_blank" rel="noopener noreferrer" aria-label="Geck REKT on Discord" @click="trackSocial('discord')"><img src="/social/discord.svg" alt=""><span class="sr-only">Discord</span></a>
        <a href="https://x.com/GeckREKT" target="_blank" rel="noopener noreferrer" aria-label="Geck REKT on X" @click="trackSocial('x')"><img src="/social/x.svg" alt=""><span class="sr-only">X</span></a>
        <a href="/" aria-label="Geck REKT website" @click="trackSocial('website')"><img src="/social/website.svg" alt=""><span class="sr-only">Website</span></a>
      </nav>
      <p>© {{ currentYear }} Geck REKT. All rights reserved.</p>
    </footer>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GeckRekt',
  data() {
    return {
      currentYear: new Date().getFullYear(),
      email: '',
      selectedInterests: [] as string[],
      heroVideoFocusBottom: false,
      formState: '',
      formMessage: 'Double opt-in. Unsubscribe or update your preferences any time.'
    }
  },
  methods: {
    updateHeroVideoFocus(event: Event) {
      const video = event.currentTarget as HTMLVideoElement
      this.heroVideoFocusBottom = video.duration > 0 && video.currentTime >= video.duration * 0.2
    },
    validateSignup(event: Event) {
      if (this.selectedInterests.length === 0) {
        event.preventDefault()
        this.formState = 'error'
        this.formMessage = 'Choose at least one type of update before joining.'
        return
      }

      this.formState = 'success'
      this.formMessage = 'Confirmation opened in a new tab. Check your inbox next to complete your subscription.'
    },
    trackSocial(network: string, location = 'footer') {
      const analytics = (window as any).gtag
      if (analytics) analytics('event', 'social_click', { network, location })
    }
  }
})
</script>

<style lang="less">
@import '../css/variables.less';

// Standalone Geck REKT landing-page palette.
@bodyBgColor: #131713;
@contentBgColor: #222820;
@textColor: #f6f0d5;
@accentColor: #f4d63d;
@highlightColor: #dc4b36;

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: @bodyBgColor; }

.game-page {
  min-height: 100vh;
  overflow: hidden;
  background: @contentBgColor;
  color: @textColor;
  font-family: 'Roboto', sans-serif;
  font-size: 18px;
  line-height: 1.6;

  a { color: inherit; }
  h1, h2 { margin: 0; font-family: 'Lilita One', 'Roboto', sans-serif; font-weight: 400; line-height: .9; text-transform: uppercase; letter-spacing: -.025em; }
}

.game-header, footer {
  width: 92vw;
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.wordmark {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 850;
  font-family: 'Lilita One', 'Roboto', sans-serif;
  font-size: .85rem;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: .05em;
}

.wordmark img { width: 34px; height: 34px; border-radius: 8px; object-fit: cover; }
.sr-only { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }

nav { display: flex; align-items: center; gap: 38px; }
nav a { text-decoration: none; text-transform: uppercase; letter-spacing: .08em; font-size: .7rem; font-weight: 750; }
.nav-cta { display: inline-flex; align-items: center; gap: 10px; border: 1px solid @textColor; padding: 12px 18px; }
.steam-icon { width: 24px; height: 24px; flex-shrink: 0; }

.hero {
  width: 92vw;
  max-width: 1200px;
  min-height: calc(100vh - 78px);
  margin: 0 auto;
  padding: 5vh 0 10vh;
  display: grid;
  grid-template-columns: 1.08fr .92fr;
  align-items: center;
  gap: 5vw;
}

.hero-copy { position: relative; z-index: 2; }
.eyebrow, .kicker, .section-label, .card-label {
  text-transform: uppercase;
  letter-spacing: .15em;
  font-weight: 750;
  font-size: .68rem;
}
.eyebrow { display: flex; gap: 12px; align-items: center; }
.eyebrow span { width: 36px; height: 2px; background: @accentColor; }
.hero-logo { width: 100%; max-width: 630px; margin: 5vh 0 3vh; display: block; border: 0; border-radius: 0; transform: rotate(-2.5deg); box-shadow: none; }
.hero-line { margin: 0 0 10px; font-size: clamp(1.3rem, 2vw, 1.8rem); font-weight: 650; }
.hero-description { max-width: 580px; color: fade(@textColor, 72%); font-size: .98rem; }
.platform-line { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
.platform-line span { padding: 5px 9px; border: 1px solid fade(@textColor, 18%); color: fade(@textColor, 72%); font-size: .66rem; text-transform: uppercase; letter-spacing: .07em; }
.platform-line strong { color: @accentColor; }
.hero-actions { display: flex; gap: 28px; align-items: center; margin-top: 32px; }
.button { min-width: 215px; padding: 15px 18px; display: inline-flex; justify-content: space-between; background: @accentColor; color: @contentBgColor !important; box-shadow: 6px 6px 0 @highlightColor; text-decoration: none; text-transform: uppercase; letter-spacing: .06em; font-size: .7rem; font-weight: 750; }
.wishlist-button { min-width: ~"min(300px, 100%)"; min-height: 68px; padding: 20px 24px; align-items: center; gap: 24px; font-size: .95rem; }
.wishlist-button .steam-icon { width: 32px; height: 32px; filter: brightness(0); }
.text-link { font-size: .7rem; font-weight: 750; text-transform: uppercase; text-underline-offset: 6px; }

.hero-art { width: 46vw; max-width: 620px; aspect-ratio: 16 / 10; position: relative; justify-self: end; transform: rotate(3.5deg); box-shadow: 14px 16px 0 @bodyBgColor; }
.hero-art > img,
.hero-art > video { width: 100%; height: 100%; display: block; object-fit: cover; }
.hero-art > video { object-position: center center; transition: object-position 1s ease; }
.hero-art > video.focus-bottom { object-position: center bottom; }
.hero-art::after { content: ''; position: absolute; inset: 0; border: 2px solid fade(@textColor, 16%); pointer-events: none; }
.sticker { position: absolute; right: -1%; top: 9%; width: 78px; height: 78px; border-radius: 50%; display: grid; place-items: center; background: @textColor; color: @contentBgColor; text-align: center; font-weight: 900; line-height: .9; transform: rotate(10deg); }
.image-tag { position: absolute; left: 14px; bottom: 14px; padding: 7px 10px; background: @contentBgColor; color: @textColor; font-size: .58rem; font-weight: 800; letter-spacing: .1em; }

.status-strip { padding: 14px 4vw; display: flex; justify-content: center; gap: 34px; background: @accentColor; color: @contentBgColor; text-transform: uppercase; font-size: .75rem; font-weight: 800; letter-spacing: .08em; transform: rotate(-2.5deg) scale(1.04); }
.status-strip i { color: @contentBgColor; font-style: normal; }

.section { width: 92vw; max-width: 1200px; margin: 0 auto; padding: 130px 0; }
.section-label { color: @accentColor; }
.about { display: grid; grid-template-columns: .4fr 1.1fr .72fr; gap: 5vw; align-items: start; }
.kicker { color: @accentColor; margin: 0 0 24px; }
.about h2, .media h2, .updates h2 { font-size: clamp(3.2rem, 6vw, 6.2rem); }
.about-copy > p:not(.kicker) { color: fade(@textColor, 72%); max-width: 640px; font-size: .98rem; }
.status-card { padding: 26px; border: 1px solid fade(@textColor, 18%); background: fade(@bodyBgColor, 22%); transform: rotate(3deg); }
.card-label { color: fade(@textColor, 58%); margin: 0 0 20px; }
.status-card > div { padding: 10px 0; display: flex; justify-content: space-between; border-bottom: 1px solid fade(@textColor, 14%); font-size: .82rem; }
.status-card strong { color: @accentColor; text-transform: uppercase; font-size: .68rem; }
.status-card small { display: block; margin-top: 22px; color: fade(@textColor, 55%); line-height: 1.5; }

.gameplay-features { padding-top: 0; }
.gameplay-feature { display: grid; grid-template-columns: .8fr 1.2fr; gap: 5vw; align-items: center; }
.gameplay-feature + .gameplay-feature { margin-top: 100px; }
.gameplay-feature-reverse { grid-template-columns: 1.2fr .8fr; }
.gameplay-feature-reverse .gameplay-copy { order: 2; }
.gameplay-copy { min-width: 0; padding: 26px 28px; border: 2px solid @accentColor; background: @highlightColor; color: white; transform: rotate(-3deg); box-shadow: 8px 9px 0 @bodyBgColor; }
.gameplay-feature:nth-child(even) .gameplay-copy { transform: rotate(3deg); }
.gameplay-copy h2 { font-size: clamp(1.7rem, 2.5vw, 2.3rem); line-height: 1.05; letter-spacing: .01em; }
.gameplay-copy > p:last-child { margin: 14px 0 0; color: white; font-size: .98rem; line-height: 1.55; max-width: 540px; }
.gameplay-clip { min-width: 0; margin: 0; padding: 10px; background: @bodyBgColor; border: 1px solid fade(@textColor, 18%); box-shadow: 8px 8px 0 fade(@bodyBgColor, 45%); }
.gameplay-clip img, .gameplay-clip video { display: block; width: 100%; height: auto; }
.gameplay-clip figcaption { padding: 10px 4px 2px; font-size: .78rem; font-weight: 700; }
.gameplay-clip figcaption span { margin-left: 8px; color: fade(@textColor, 52%); font-size: .72rem; font-weight: 400; }

.press-kit-callout { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px; margin-top: 36px; padding: 28px; border: 1px solid fade(@textColor, 22%); }
.press-kit-callout p { margin: 0; }
.press-kit-callout .kicker { margin-bottom: 8px; }

.media { border-top: 1px solid fade(@textColor, 14%); }
.section-heading { margin-bottom: 60px; display: flex; justify-content: space-between; align-items: flex-start; }
.media h2 span { color: @highlightColor; }
.media-grid { display: grid; grid-template-columns: 1.35fr .75fr .75fr; gap: 20px; align-items: end; }
.video-embed { width: 100%; aspect-ratio: 16 / 9; background: @bodyBgColor; }
.video-embed iframe { width: 100%; height: 100%; display: block; border: 0; }
.media-image { width: 100%; aspect-ratio: 16 / 10; display: block; background: @bodyBgColor; object-fit: cover; }
.placeholder { position: relative; aspect-ratio: 16 / 10; display: grid; place-items: center; overflow: hidden; }
.trailer { background: @highlightColor; }
.trailer::before, .trailer::after { content: ''; position: absolute; width: 76%; aspect-ratio: 1; border: 2px solid fade(@contentBgColor, 24%); border-radius: 50%; }
.trailer::after { width: 42%; }
.play { z-index: 1; width: 68px; height: 68px; padding-left: 4px; display: grid; place-items: center; border-radius: 50%; background: @accentColor; color: white; }
.placeholder small { position: absolute; left: 16px; bottom: 12px; text-transform: uppercase; font-weight: 800; letter-spacing: .1em; font-size: .6rem; }
.still { background: @bodyBgColor; }
.behind { background: @accentColor; }
.placeholder b { color: fade(@textColor, 8%); font-size: 4.5rem; }
.behind b { color: fade(@contentBgColor, 15%); }
.media-card p { margin: 12px 0 0; font-weight: 700; font-size: .82rem; }
.media-card em { margin-left: 7px; color: fade(@textColor, 52%); font-style: normal; font-weight: 400; font-size: .72rem; }

.community { border-top: 1px solid fade(@textColor, 14%); }
.community h2 { font-size: clamp(3.2rem, 6vw, 6.2rem); }
.community .section-heading { margin-bottom: 26px; }
.community-intro { max-width: 650px; margin: 0 0 36px; color: fade(@textColor, 72%); font-size: 1rem; }
.community-links { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
.community-link { display: flex; align-items: center; gap: 18px; padding: 24px; border: 1px solid fade(@textColor, 25%); background: @bodyBgColor; text-decoration: none; transition: border-color .15s ease, transform .15s ease; }
.community-link img { width: 30px; height: 30px; flex-shrink: 0; }
.community-link strong { display: block; font-size: 1.1rem; }
.community-link small { display: block; margin-top: 4px; color: fade(@textColor, 65%); font-size: .8rem; }
.community-arrow { margin-left: auto; color: @accentColor; }
.community-discord { border-color: @accentColor; }
.community-link:hover, .community-link:focus-visible { border-color: @accentColor; transform: translateY(-4px); }
.updates { padding: 100px ~"max(4vw, calc((100vw - 1200px) / 2))"; display: grid; grid-template-columns: 1fr .9fr; gap: 8vw; align-items: end; background: @highlightColor; color: white; }
.updates .kicker { color: white; }
.signup > label { display: block; margin-bottom: 16px; font-size: .98rem; font-weight: 600; }
.input-row { display: flex; }
.input-row input { width: 100%; min-width: 0; flex: 1; padding: 16px 4px; border: 0; border-bottom: 2px solid white; border-radius: 0; outline: 0; background: transparent; color: white; font: 700 .72rem 'Roboto', sans-serif; }
.input-row input::placeholder { color: fade(white, 75%); }
.input-row input:disabled { opacity: .7; }
.signup fieldset { margin: 24px 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px 18px; border: 0; }
.signup legend { margin-bottom: 10px; text-transform: uppercase; letter-spacing: .09em; font-size: .64rem; font-weight: 800; }
.interest { display: flex; gap: 9px; align-items: center; font-size: .78rem; }
.interest input { width: 17px; height: 17px; margin: 0; accent-color: @accentColor; }
.signup-button { width: 100%; padding: 15px 18px; border: 0; background: @contentBgColor; color: white; text-transform: uppercase; font: 750 .68rem 'Roboto', sans-serif; letter-spacing: .06em; }
.signup-button { cursor: pointer; }
.signup-button:hover { background: @bodyBgColor; }
.honeypot { position: absolute !important; left: -9999px !important; width: 1px !important; height: 1px !important; opacity: 0 !important; pointer-events: none !important; }
.consent-note { margin: 12px 0 0; font-size: .66rem; opacity: .76; }
.form-note { min-height: 1.4em; margin-bottom: 0; font-size: .68rem; opacity: .72; }
.form-note.success { opacity: 1; font-weight: 700; }
.form-note.error { opacity: 1; color: #fff; }

footer { min-height: 115px; color: fade(@textColor, 56%); font-size: .68rem; }
.social-links { gap: 10px; }
.social-links a { width: 42px; height: 42px; display: grid; place-items: center; border: 1px solid fade(@textColor, 20%); transition: border-color .15s ease, background .15s ease, transform .15s ease; }
.social-links img { width: 19px; height: 19px; display: block; }
.social-links a:hover, .social-links a:focus-visible { border-color: @accentColor; background: @accentColor; transform: translateY(-2px); }

@media (max-width: 900px) {
  .hero { grid-template-columns: 1fr; }
  .hero-art { width: 88vw; max-width: 680px; justify-self: center; order: -1; }
  .hero-copy { width: 100%; }
  .hero-logo { margin-top: 24px; }
  .about { grid-template-columns: 1fr; }
  .community-links { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .gameplay-feature, .gameplay-feature-reverse { grid-template-columns: 1fr; gap: 24px; }
  .gameplay-feature-reverse .gameplay-copy { order: 0; }
  .gameplay-feature + .gameplay-feature { margin-top: 64px; }
  .status-card { max-width: 520px; }
  .media-grid { grid-template-columns: 1fr 1fr; }
  .feature { grid-column: span 2; }
  .updates { grid-template-columns: 1fr; }
}

@media (max-width: 620px) {
  .game-header nav { gap: 12px; flex-wrap: wrap; justify-content: flex-end; }
  .hero-art { width: 104vw; margin-left: -8vw; }
  .hero-logo { width: 100%; margin-top: 20px; border-radius: 0; box-shadow: none; }
  .eyebrow { line-height: 1.35; }
  .hero-actions { flex-direction: column; align-items: flex-start; }
  .status-strip span:last-child, .status-strip i:last-of-type { display: none; }
  .section { padding: 90px 0; }
  .gameplay-features { padding-top: 0; }
  .section-heading { display: block; }
  .section-heading .section-label { margin-bottom: 30px; }
  .media-grid { display: block; }
  .media-card { margin-bottom: 34px; }
  .community-links { grid-template-columns: 1fr; }
  .signup fieldset { grid-template-columns: 1fr; }
  footer { padding: 34px 0; flex-direction: column; gap: 14px; text-align: center; }
  footer .social-links { display: flex; order: 2; }
  footer > p { order: 3; }
  footer .wordmark { order: 1; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}
</style>
