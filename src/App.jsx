import { useEffect, useRef, useState } from 'react';
import { LETTER_CONFIG } from './config';
import HeartsBackground from './components/HeartsBackground';
import HeartBurst from './components/HeartBurst';

function loadYouTubeApi() {
  return new Promise((resolve) => {
    if (window.YT && window.YT.Player) {
      resolve(window.YT);
      return;
    }

    const existing = document.getElementById('youtube-iframe-api');
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      resolve(window.YT);
    };

    if (!existing) {
      const script = document.createElement('script');
      script.id = 'youtube-iframe-api';
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => resolve(null);
      document.head.appendChild(script);
    }
  });
}

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const ytContainerRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const ytReadyRef = useRef(false);
  const prebufferedRef = useRef(false);
  const userOpenedRef = useRef(false);

  const triggerInstantPlay = () => {
    const player = ytPlayerRef.current;
    if (!ytReadyRef.current || !player) return;

    try {
      player.unMute();
      player.setVolume(100);
      // Keraksiz seekTo buffer'ni buzadi — faqat juda uzoqqa ketib qolgan bo‘lsagina qaytaramiz
      const currentTime = typeof player.getCurrentTime === 'function' ? player.getCurrentTime() : 0;
      const start = LETTER_CONFIG.music.startSeconds;
      if (currentTime > 0 && Math.abs(currentTime - start) > 3 && !prebufferedRef.current) {
        player.seekTo(start, true);
      }
      player.playVideo();
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    let cancelled = false;

    loadYouTubeApi().then((YT) => {
      if (cancelled || !YT || !YT.Player || !ytContainerRef.current) return;

      const startSeconds = LETTER_CONFIG.music.startSeconds;
      const origin = typeof window !== 'undefined' ? window.location.origin : undefined;

      ytPlayerRef.current = new YT.Player(ytContainerRef.current, {
        width: '200',
        height: '200',
        videoId: LETTER_CONFIG.music.youtubeVideoId,
        playerVars: {
          autoplay: 1,
          mute: 1, // Avval ovozsiz qizdirib (pre-buffer) olamiz, shunda bosilishi bilan darhol chiqadi
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          start: startSeconds,
          playlist: LETTER_CONFIG.music.youtubeVideoId,
          ...(origin && origin.startsWith('http') ? { origin } : {}),
        },
        events: {
          onReady: (event) => {
            ytReadyRef.current = true;
            try {
              if (userOpenedRef.current) {
                event.target.unMute();
                event.target.setVolume(100);
                event.target.playVideo();
              } else {
                event.target.mute();
                event.target.playVideo();
              }
            } catch {
              // ignore
            }
          },
          onStateChange: (event) => {
            if (event.data === YT.PlayerState.PLAYING) {
              if (!userOpenedRef.current && !prebufferedRef.current) {
                // Kerakli soniyada yuklanib bo‘ldi — qayta seekTo qilmasdan (buffer buzilmasin!) pauzada ushlaymiz
                prebufferedRef.current = true;
                try {
                  event.target.pauseVideo();
                } catch {
                  // ignore
                }
              } else if (userOpenedRef.current) {
                try {
                  event.target.unMute();
                  event.target.setVolume(100);
                } catch {
                  // ignore
                }
              }
            } else if (event.data === YT.PlayerState.ENDED) {
              event.target.seekTo(startSeconds, true);
              event.target.playVideo();
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      if (ytPlayerRef.current && typeof ytPlayerRef.current.destroy === 'function') {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const handleOpenLetter = () => {
    userOpenedRef.current = true;
    triggerInstantPlay();
    setBurstKey((prev) => prev + 1);
    setIsOpened(true);
  };

  return (
    <main className={`page ${isOpened ? 'is-opened' : 'is-intro'}`}>
      {/* Yashirin YouTube audio pleyeri — kirish ekranidayoq pre-buffer qilinadi */}
      <div className="yt-hidden-player" aria-hidden="true">
        <div ref={ytContainerRef} />
      </div>

      <HeartsBackground />
      <HeartBurst burstKey={burstKey} />

      {!isOpened ? (
        <section className="intro-card" aria-label="Kirish ekrani">
          <div className="intro-heart-badge" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
          </div>

          <h1 className="intro-greeting">{LETTER_CONFIG.intro.greeting}</h1>
          <p className="intro-question">{LETTER_CONFIG.intro.question}</p>

          <button type="button" className="open-btn" onClick={handleOpenLetter}>
            <span className="open-btn-shimmer" aria-hidden="true" />
            <span>{LETTER_CONFIG.intro.buttonText}</span>
            <span className="open-btn-heart" aria-hidden="true">❤</span>
          </button>
        </section>
      ) : (
        <article className="letter-card">
          <h1 className="letter-title reveal-item delay-1">{LETTER_CONFIG.title}</h1>

          <div className="letter-text">
            {LETTER_CONFIG.paragraphs.map((paragraph, idx) => (
              <p key={idx} className={`reveal-item delay-${idx + 2}`}>
                {paragraph}
              </p>
            ))}
          </div>

          <p className="letter-final reveal-item delay-5">{LETTER_CONFIG.finalLine}</p>

          <div className="big-heart-wrap reveal-item delay-6" aria-label="Katta qizil yurak">
            <div className="big-heart-glow" aria-hidden="true" />
            <svg className="big-heart" viewBox="0 0 24 24" role="img" aria-hidden="true">
              <defs>
                <linearGradient id="rubyHeartGrad" x1="20%" y1="10%" x2="80%" y2="95%">
                  <stop offset="0%" stopColor="#FF3B5C" />
                  <stop offset="48%" stopColor="#E11D48" />
                  <stop offset="100%" stopColor="#9F1239" />
                </linearGradient>
                <radialGradient id="heartShine" cx="34%" cy="30%" r="36%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.58" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path
                fill="url(#rubyHeartGrad)"
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
              <path
                fill="url(#heartShine)"
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
          </div>
        </article>
      )}
    </main>
  );
}
