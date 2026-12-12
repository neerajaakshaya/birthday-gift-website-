import React, { useEffect, useRef, useState } from 'react';
import {
  CAKE_DESIGNS,
  CHARACTER_OPTIONS,
  CharacterChoiceId,
  CreationMode,
  DEFAULT_FRIEND_WISHES,
  FriendWish,
  GiftDraft,
} from '../../data/everafterData';
import { resolveMediaUrl } from '../../utils/mediaStore';
import { MicBlowController, startMicBlowDetection } from '../../utils/micBlowDetector';
import { soundtrackPlayer } from '../../utils/soundtrack';
import { MaterialIcon } from '../MaterialIcon';
import { SafeImage } from '../SafeImage';
import { BirthdayCake2D } from './BirthdayCake2D';
import { BirthdayCharacter2D, CharacterPose } from './BirthdayCharacter2D';
import { BirthdayThreeDStage } from './BirthdayThreeDStage';
import { FireworksCanvas } from './FireworksCanvas';

interface BirthdayJourneyExperienceProps {
  gift: GiftDraft;
  mode: CreationMode;
  musicPlaying: boolean;
  onToggleMusic: (song?: string) => void;
  isPreviewBanner?: boolean;
}

const SCENES = [
  { id: 0, short: 'Welcome', title: 'Magical Welcome', icon: 'celebration' },
  { id: 1, short: 'Cake', title: 'Make a Wish', icon: 'cake' },
  { id: 2, short: 'Letter', title: 'Personal Letter', icon: 'mail' },
  { id: 3, short: 'Memories', title: 'Photo Memories', icon: 'photo_library' },
  { id: 4, short: 'Friends', title: 'Friends & Cheers', icon: 'diversity_1' },
  { id: 5, short: 'Finale', title: 'Grand Finale', icon: 'flare' },
];

export const BirthdayJourneyExperience: React.FC<BirthdayJourneyExperienceProps> = ({
  gift,
  mode,
  musicPlaying,
  onToggleMusic,
  isPreviewBanner = false,
}) => {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  // Scene 2: Cake & Candles & Mic
  const [candlesLit, setCandlesLit] = useState<boolean[]>([true, true, true, true, true]);
  const [smokeActive, setSmokeActive] = useState(false);
  const [confettiActive, setConfettiActive] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [micError, setMicError] = useState<string | null>(null);
  const micCtrlRef = useRef<MicBlowController | null>(null);

  // Scene 3: Letter & Voice
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [resolvedVoiceUrl, setResolvedVoiceUrl] = useState<string | null>(null);
  const [voicePlaying, setVoicePlaying] = useState(false);
  const [ttsReading, setTtsReading] = useState(false);
  const voiceAudioRef = useRef<HTMLAudioElement | null>(null);

  // Scene 4: Photo Memories
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [autoPlayGallery, setAutoPlayGallery] = useState(false);

  // Scene 5: Friends, Wishes & Video Toast
  const [troupePose, setTroupePose] = useState<CharacterPose>('dance');
  const [celebrating, setCelebrating] = useState(false);
  const [resolvedMainVideoUrl, setResolvedMainVideoUrl] = useState<string | null>(null);
  const [resolvedFriendMedia, setResolvedFriendMedia] = useState<
    Record<string, { voiceUrl?: string | null; videoUrl?: string | null }>
  >({});

  // Scene 6: Grand Finale
  const [fireworkSignal, setFireworkSignal] = useState(1);
  const [surpriseOpen, setSurpriseOpen] = useState(false);

  const recipientFirst = (gift.recipientName || 'Friend').split(' ')[0] || 'Friend';
  const mainCharacter: CharacterChoiceId = gift.characterChoice || 'teddy';
  const characterMeta =
    CHARACTER_OPTIONS.find((c) => c.id === mainCharacter) || CHARACTER_OPTIONS[0];
  const cakeMeta = CAKE_DESIGNS.find((c) => c.id === gift.cakeDesign) || CAKE_DESIGNS[0];
  const memories = gift.memories.length > 0 ? gift.memories : [];
  const friendWishes: FriendWish[] =
    gift.friendWishes && gift.friendWishes.length > 0
      ? gift.friendWishes
      : DEFAULT_FRIEND_WISHES;

  const allCandlesOut = candlesLit.every((lit) => !lit);

  // Resolve uploaded IndexedDB / signed media URLs cleanly
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const vUrl = await resolveMediaUrl(gift.voiceMessageUrl);
      const vidUrl = await resolveMediaUrl(gift.videoUrl);
      if (!cancelled) {
        setResolvedVoiceUrl(vUrl);
        setResolvedMainVideoUrl(vidUrl);
      }
      const nextFriendMedia: Record<string, { voiceUrl?: string | null; videoUrl?: string | null }> =
        {};
      for (const fw of friendWishes) {
        nextFriendMedia[fw.id] = {
          voiceUrl: await resolveMediaUrl(fw.voiceUrl),
          videoUrl: await resolveMediaUrl(fw.videoUrl),
        };
      }
      if (!cancelled) {
        setResolvedFriendMedia(nextFriendMedia);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [gift.voiceMessageUrl, gift.videoUrl, friendWishes]);

  // Cleanup mic & speech synthesis on unmount or leaving Scene 2/3
  useEffect(() => {
    if (sceneIndex !== 1 && micCtrlRef.current) {
      micCtrlRef.current.stop();
      micCtrlRef.current = null;
      setMicActive(false);
    }
    if (sceneIndex !== 2 && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setTtsReading(false);
    }
  }, [sceneIndex]);

  useEffect(() => {
    return () => {
      micCtrlRef.current?.stop();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Gallery auto-advance in Scene 4
  useEffect(() => {
    if (sceneIndex !== 3 || !autoPlayGallery || memories.length <= 1) return;
    const id = window.setInterval(() => {
      setActivePhotoIdx((i) => (i + 1) % memories.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [sceneIndex, autoPlayGallery, memories.length]);

  const goToScene = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(SCENES.length - 1, targetIdx));
    if (clamped === sceneIndex) return;
    setTransitioning(true);
    window.setTimeout(() => {
      setSceneIndex(clamped);
      setTransitioning(false);
    }, 240);
  };

  const handleEnterSurprise = () => {
    soundtrackPlayer.playSparkleChime();
    if (gift.musicEnabled && !musicPlaying) {
      onToggleMusic(gift.song || 'Birthday Music Box');
    }
    goToScene(1);
  };

  const triggerCandleCelebration = () => {
    setSmokeActive(true);
    setConfettiActive(true);
    soundtrackPlayer.playCandleWhoosh();
    window.setTimeout(() => soundtrackPlayer.playSparkleChime(), 160);
  };

  const handleToggleCandle = (idx: number) => {
    setCandlesLit((prev) => {
      const next = prev.map((lit, i) => (i === idx ? !lit : lit));
      if (!next[idx]) {
        setSmokeActive(true);
        soundtrackPlayer.playCandleWhoosh();
      }
      if (next.every((v) => !v)) {
        triggerCandleCelebration();
      }
      return next;
    });
  };

  const handleBlowAllCandles = () => {
    setCandlesLit([false, false, false, false, false]);
    micCtrlRef.current?.stop();
    setMicActive(false);
    setMicLevel(0);
    triggerCandleCelebration();
  };

  const handleRelightCandles = () => {
    setCandlesLit([true, true, true, true, true]);
    setSmokeActive(false);
    setConfettiActive(false);
    soundtrackPlayer.playSparkleChime();
  };

  const handleToggleMicBlow = async () => {
    if (micActive) {
      micCtrlRef.current?.stop();
      micCtrlRef.current = null;
      setMicActive(false);
      setMicLevel(0);
      return;
    }
    setMicError(null);
    setMicActive(true);
    const ctrl = await startMicBlowDetection({
      onLevel: (lvl) => setMicLevel(lvl),
      onBlowDetected: () => {
        setCandlesLit([false, false, false, false, false]);
        setMicActive(false);
        setMicLevel(0);
        triggerCandleCelebration();
      },
      onError: (msg) => {
        setMicActive(false);
        setMicLevel(0);
        setMicError(msg);
      },
    });
    micCtrlRef.current = ctrl;
  };

  const handleOpenEnvelope = () => {
    if (!envelopeOpen) {
      setEnvelopeOpen(true);
      soundtrackPlayer.playSparkleChime();
    }
  };

  const handleReadLetterAloud = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (ttsReading) {
      window.speechSynthesis.cancel();
      setTtsReading(false);
      return;
    }
    const text = `Dear ${recipientFirst}. ${gift.letterBody} ${gift.extraMessage || ''} ${gift.closingMessage}`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.94;
    utter.pitch = 1.03;
    utter.onend = () => setTtsReading(false);
    utter.onerror = () => setTtsReading(false);
    setTtsReading(true);
    window.speechSynthesis.speak(utter);
  };

  const handleTriggerCheer = () => {
    setCelebrating(true);
    setTroupePose((prev) => (prev === 'dance' ? 'clap' : 'dance'));
    soundtrackPlayer.playSparkleChime();
    window.setTimeout(() => setCelebrating(false), 2600);
  };

  const handleLaunchFirework = () => {
    setFireworkSignal((n) => n + 1);
    soundtrackPlayer.playFireworkPop();
  };

  const handleReplayAll = () => {
    setCandlesLit([true, true, true, true, true]);
    setSmokeActive(false);
    setConfettiActive(false);
    setEnvelopeOpen(false);
    setActivePhotoIdx(0);
    setSurpriseOpen(false);
    goToScene(0);
    soundtrackPlayer.playSparkleChime();
  };

  const decorationBgClass =
    gift.decorationStyle === 'starlight-pastel'
      ? 'from-[#1F1638] via-[#3A225A] to-[#1A132F] text-warm-ivory'
      : gift.decorationStyle === 'garden-confetti'
        ? 'from-blush-pink/75 via-warm-ivory to-champagne-tint/70 text-light-on-background'
        : 'from-blush-pink/65 via-champagne-tint/50 to-soft-lavender/75 text-light-on-background';

  const isDarkDecor = gift.decorationStyle === 'starlight-pastel';
  const activeSceneMeta = SCENES[sceneIndex];

  return (
    <div
      className={`rounded-2xl bg-gradient-to-b ${decorationBgClass} border border-champagne-gold/35 shadow-2xl overflow-hidden flex flex-col`}
    >
      {/* TOP INTERACTIVE JOURNEY NAVIGATION BAR */}
      <div className="bg-warm-ivory/95 text-light-primary border-b border-light-outline-variant/45 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MaterialIcon name="cake" filled className="text-rose-pink text-title-md" />
          <span className="font-label text-label-sm sm:text-label-md">
            {recipientFirst}&apos;s Birthday · {mode === '3d' ? 'Interactive 3D' : 'Animation'}
            {isPreviewBanner ? ' Preview' : ''}
          </span>
        </div>

        {/* 6 Scene Pills */}
        <nav aria-label="Birthday Journey Scenes" className="flex flex-wrap items-center gap-1.5">
          {SCENES.map((sc) => {
            const active = sc.id === sceneIndex;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => goToScene(sc.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full font-label text-label-sm transition-colors ${
                  active
                    ? 'bg-light-primary text-light-on-primary shadow-sm'
                    : 'bg-soft-lavender/70 text-light-primary hover:bg-blush-pink/60'
                }`}
              >
                <span className="tabular-nums">{sc.id + 1}.</span>
                <span className="hidden sm:inline">{sc.short}</span>
              </button>
            );
          })}
        </nav>

        {/* Audio & Replay Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleMusic(gift.song || 'Birthday Music Box')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-champagne-tint border border-champagne-gold/50 text-light-primary font-label text-label-sm hover:bg-champagne-gold/25 transition-colors"
          >
            <MaterialIcon
              name={musicPlaying ? 'volume_up' : 'volume_off'}
              className="text-body-sm text-light-secondary"
            />
            <span className="hidden md:inline">
              {musicPlaying ? 'Music On' : 'Play Music'}
            </span>
          </button>
          <button
            type="button"
            onClick={handleReplayAll}
            title="Replay Celebration from Scene 1"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-warm-ivory border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-soft-lavender transition-colors"
          >
            <MaterialIcon name="replay" className="text-body-sm" />
            <span className="hidden sm:inline">Replay</span>
          </button>
        </div>
      </div>

      {/* MAIN SCENE CANVAS AREA WITH LOADING TRANSITION CURTAIN */}
      <div className="relative flex-1 p-4 sm:p-7 md:p-9">
        {transitioning && (
          <div className="absolute inset-0 z-30 bg-warm-ivory/90 flex flex-col items-center justify-center gap-3 text-light-primary">
            <MaterialIcon
              name={activeSceneMeta.icon}
              filled
              className="text-display-md text-champagne-gold animate-shimmer"
            />
            <span className="font-display italic text-headline-sm">
              Opening {activeSceneMeta.title}...
            </span>
          </div>
        )}

        {/* ==================== SCENE 1: MAGICAL WELCOME ==================== */}
        {sceneIndex === 0 && (
          <section className="relative flex flex-col gap-6 items-center text-center">
            {/* Floating Balloons & Stars */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="hidden sm:block absolute top-2 left-6 w-9 h-12 rounded-full bg-rose-pink/60 animate-balloon" />
              <div className="hidden sm:block absolute top-8 right-8 w-8 h-10 rounded-full bg-soft-lavender/90 border border-champagne-gold animate-balloon" />
              <div className="absolute top-20 left-1/4 w-2.5 h-2.5 rounded-full bg-champagne-gold animate-confetti" />
              <div className="absolute bottom-12 right-1/4 w-3 h-3 rounded-full bg-rose-pink/70 animate-confetti" />
            </div>

            <div className="relative z-10 flex flex-col items-center gap-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-warm-ivory/95 border border-champagne-gold/50 font-label text-label-sm text-light-primary shadow-sm">
                <MaterialIcon name="auto_awesome" filled className="text-champagne-gold text-body-md" />
                <span>Scene 1 of 6 · A Magical Birthday Celebration</span>
              </span>
              <h1
                className={`font-display text-display-md sm:text-display-lg text-balance ${
                  isDarkDecor ? 'text-warm-ivory' : 'text-light-primary'
                }`}
              >
                {gift.greetingHeadline || `Happy Birthday, ${recipientFirst}!`}
              </h1>
              <p
                className={`font-body text-body-lg text-pretty ${
                  isDarkDecor ? 'text-champagne-tint' : 'text-light-on-surface-variant'
                }`}
              >
                {gift.senderName} created a six-chapter interactive birthday surprise just for{' '}
                <strong>{gift.recipientName}</strong>.
              </p>
            </div>

            {mode === '3d' ? (
              <div className="w-full max-w-4xl">
                <BirthdayThreeDStage
                  gift={gift}
                  sceneIndex={0}
                  candlesLit={candlesLit}
                  envelopeOpen={envelopeOpen}
                  celebrating={celebrating}
                  activePhotoIdx={activePhotoIdx}
                  fireworkSignal={fireworkSignal}
                  onToggleCandle={handleToggleCandle}
                  onOpenEnvelope={handleOpenEnvelope}
                  onSelectMemory={setActivePhotoIdx}
                  onLaunchFirework={handleLaunchFirework}
                />
              </div>
            ) : (
              <div className="relative z-10 w-full max-w-3xl rounded-2xl bg-warm-ivory/90 border border-champagne-gold/45 p-6 sm:p-10 shadow-xl flex flex-col items-center gap-5">
                <div className="flex items-center justify-center gap-4">
                  <div className="hidden sm:flex flex-col items-center animate-balloon">
                    <div className="w-11 h-14 rounded-full bg-gradient-to-br from-blush-pink to-rose-pink/70 shadow-md" />
                    <div className="w-px h-10 bg-champagne-gold" />
                  </div>
                  <BirthdayCharacter2D character={mainCharacter} pose="wave" className="w-40 h-40" />
                  <div className="hidden sm:flex flex-col items-center animate-balloon">
                    <div className="w-11 h-14 rounded-full bg-gradient-to-br from-soft-lavender to-champagne-tint shadow-md" />
                    <div className="w-px h-10 bg-champagne-gold" />
                  </div>
                </div>
                <p className="font-display italic text-headline-sm text-light-primary">
                  “Hello {recipientFirst}! {characterMeta.name} has been waiting for you.”
                </p>
              </div>
            )}

            <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleEnterSurprise}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-xl hover:bg-light-primary-container transition-transform hover:-translate-y-0.5 min-h-[48px]"
              >
                <MaterialIcon name="celebration" filled className="text-champagne-gold text-title-md" />
                <span>Enter Your Surprise</span>
                <MaterialIcon name="arrow_forward" className="text-body-md" />
              </button>
            </div>
          </section>
        )}

        {/* ==================== SCENE 2: INTERACTIVE BIRTHDAY CAKE ==================== */}
        {sceneIndex === 1 && (
          <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {confettiActive && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-20">
                {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
                  <span
                    key={idx}
                    className="absolute w-3 h-3 rounded-full bg-champagne-gold animate-confetti"
                    style={{
                      top: `${12 + ((idx * 11) % 60)}%`,
                      left: `${8 + ((idx * 13) % 84)}%`,
                    }}
                  />
                ))}
              </div>
            )}

            <div className="lg:col-span-7">
              {mode === '3d' ? (
                <BirthdayThreeDStage
                  gift={gift}
                  sceneIndex={1}
                  candlesLit={candlesLit}
                  envelopeOpen={envelopeOpen}
                  celebrating={celebrating}
                  activePhotoIdx={activePhotoIdx}
                  fireworkSignal={fireworkSignal}
                  onToggleCandle={handleToggleCandle}
                  onOpenEnvelope={handleOpenEnvelope}
                  onSelectMemory={setActivePhotoIdx}
                  onLaunchFirework={handleLaunchFirework}
                />
              ) : (
                <div className="rounded-2xl bg-warm-ivory/95 border border-champagne-gold/45 p-6 sm:p-10 shadow-xl flex flex-col items-center">
                  <BirthdayCake2D
                    cakeDesign={gift.cakeDesign}
                    candlesLit={candlesLit}
                    onToggleCandle={handleToggleCandle}
                    smokeActive={smokeActive}
                  />
                  <span className="font-label text-label-sm text-light-secondary mt-2">
                    Cake Style: {cakeMeta.name} · Tap any candle directly
                  </span>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-warm-ivory/95 text-light-primary border border-champagne-gold/45 p-6 sm:p-8 shadow-xl flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                  Scene 2 of 6 · {cakeMeta.name}
                </span>
                <h2 className="font-display text-headline-lg text-light-primary">
                  Make a Birthday Wish, {recipientFirst}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Close your eyes and make a wish. Use your microphone to blow gently at the candles, or tap below to blow them out!
                </p>
              </div>

              {/* Candle Status Row */}
              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-blush-pink/40 border border-light-outline-variant/40">
                {candlesLit.map((lit, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleToggleCandle(idx)}
                    className={`flex-1 py-2 rounded-lg font-label text-label-sm transition-colors min-h-[44px] ${
                      lit
                        ? 'bg-champagne-tint text-light-primary border border-champagne-gold'
                        : 'bg-white/70 text-light-on-surface-variant border border-light-outline-variant/40'
                    }`}
                  >
                    {lit ? `🔥 #${idx + 1}` : `💨 #${idx + 1}`}
                  </button>
                ))}
              </div>

              {/* Microphone Blow Detector */}
              <div className="rounded-xl bg-soft-lavender/45 border border-light-outline-variant/50 p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <MaterialIcon
                      name={micActive ? 'mic' : 'mic_none'}
                      className="text-light-primary text-title-md"
                    />
                    <span className="font-label text-label-md text-light-primary">
                      {micActive ? 'Listening for your breath...' : 'Optional Microphone Blow'}
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={allCandlesOut}
                    onClick={handleToggleMicBlow}
                    className={`px-4 py-2 rounded-full font-label text-label-sm transition-colors disabled:opacity-45 min-h-[40px] ${
                      micActive
                        ? 'bg-ruby-red text-white'
                        : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                    }`}
                  >
                    {micActive ? 'Stop Mic' : 'Enable Mic Blow'}
                  </button>
                </div>

                {micActive && (
                  <div className="flex flex-col gap-1">
                    <div className="w-full h-2.5 rounded-full bg-white overflow-hidden border border-light-outline-variant/40">
                      <div
                        className="h-full bg-gradient-to-r from-rose-pink to-champagne-gold transition-all duration-75"
                        style={{ width: `${Math.round(micLevel * 100)}%` }}
                      />
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Blow softly near your microphone until the bar fills!
                    </span>
                  </div>
                )}

                {micError && (
                  <p className="font-body text-body-sm text-ruby-red">{micError}</p>
                )}
              </div>

              {/* Tap-to-Blow Alternative */}
              <div className="flex flex-wrap gap-3">
                {!allCandlesOut ? (
                  <button
                    type="button"
                    onClick={handleBlowAllCandles}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-lg hover:bg-light-primary-container transition-colors min-h-[48px]"
                  >
                    <MaterialIcon name="air" className="text-champagne-gold text-title-md" />
                    <span>Tap to Blow Out Candles</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleRelightCandles}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-champagne-tint border border-champagne-gold text-light-primary font-label text-label-md hover:bg-champagne-gold/25 transition-colors min-h-[48px]"
                  >
                    <MaterialIcon name="local_fire_department" className="text-rose-pink text-title-md" />
                    <span>Relight Candles</span>
                  </button>
                )}
              </div>

              {allCandlesOut && (
                <div className="rounded-xl bg-gradient-to-r from-champagne-tint/85 to-blush-pink/70 border border-champagne-gold p-4 text-center flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-light-secondary">
                    Wish Made!
                  </span>
                  <p className="font-display italic text-headline-sm text-light-primary">
                    “May every single wish you made tonight bloom into reality, {recipientFirst}.”
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ==================== SCENE 3: PERSONAL LETTER ==================== */}
        {sceneIndex === 2 && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              {mode === '3d' ? (
                <BirthdayThreeDStage
                  gift={gift}
                  sceneIndex={2}
                  candlesLit={candlesLit}
                  envelopeOpen={envelopeOpen}
                  celebrating={celebrating}
                  activePhotoIdx={activePhotoIdx}
                  fireworkSignal={fireworkSignal}
                  onToggleCandle={handleToggleCandle}
                  onOpenEnvelope={handleOpenEnvelope}
                  onSelectMemory={setActivePhotoIdx}
                  onLaunchFirework={handleLaunchFirework}
                />
              ) : (
                <div className="rounded-2xl bg-warm-ivory/95 border border-champagne-gold/45 p-8 shadow-xl flex flex-col items-center text-center gap-4">
                  <BirthdayCharacter2D
                    character={mainCharacter}
                    pose="envelope"
                    onClick={handleOpenEnvelope}
                    className="w-52 h-52"
                  />
                  <span className="font-display italic text-headline-sm text-light-primary">
                    {characterMeta.name} brought a letter for you!
                  </span>
                  {!envelopeOpen && (
                    <button
                      type="button"
                      onClick={handleOpenEnvelope}
                      className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-md hover:bg-light-primary-container transition-colors"
                    >
                      Click Envelope to Open
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              {!envelopeOpen ? (
                <button
                  type="button"
                  onClick={handleOpenEnvelope}
                  className="w-full rounded-2xl bg-warm-ivory/95 border-2 border-champagne-gold/60 p-10 sm:p-14 text-center flex flex-col items-center gap-4 shadow-2xl hover:scale-[1.01] transition-transform"
                >
                  <div className="w-16 h-16 rounded-full bg-ruby-red text-warm-ivory border-2 border-champagne-gold flex items-center justify-center shadow-lg animate-shimmer">
                    <MaterialIcon name="mark_email_unread" filled className="text-headline-md" />
                  </div>
                  <span className="font-label text-label-sm text-light-secondary uppercase tracking-widest">
                    Scene 3 of 6 · Sealed Envelope
                  </span>
                  <h2 className="font-display italic text-display-sm text-light-primary">
                    A Personal Birthday Letter from {gift.senderName}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                    Tap this wax seal or click the envelope held by {characterMeta.name} to unfold your letter.
                  </p>
                  <span className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md">
                    Open Envelope
                  </span>
                </button>
              ) : (
                <article className="animate-letter-open rounded-2xl bg-warm-ivory border border-champagne-gold/55 p-7 sm:p-10 shadow-2xl flex flex-col gap-5 text-light-primary">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant/40 pb-4">
                    <div>
                      <span className="font-label text-label-sm text-light-secondary uppercase">
                        Scene 3 · Handwritten Note
                      </span>
                      <h2 className="font-handwriting text-headline-lg text-light-primary">
                        Dearest {recipientFirst},
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {resolvedVoiceUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            const audio = voiceAudioRef.current;
                            if (!audio) return;
                            if (voicePlaying) {
                              audio.pause();
                              setVoicePlaying(false);
                            } else {
                              void audio.play();
                              setVoicePlaying(true);
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blush-pink text-light-primary font-label text-label-sm border border-rose-pink/40 hover:bg-rose-pink/25 transition-colors"
                        >
                          <MaterialIcon
                            name={voicePlaying ? 'pause_circle' : 'record_voice_over'}
                            className="text-body-md"
                          />
                          <span>{voicePlaying ? 'Pause Voice Note' : 'Play Sender Voice'}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={handleReadLetterAloud}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-soft-lavender text-light-primary font-label text-label-sm border border-light-outline-variant hover:bg-champagne-tint transition-colors"
                      >
                        <MaterialIcon
                          name={ttsReading ? 'stop_circle' : 'spatial_audio_off'}
                          className="text-body-md"
                        />
                        <span>{ttsReading ? 'Stop Reading' : 'Read Aloud'}</span>
                      </button>
                    </div>
                  </div>

                  <p className="font-handwriting text-[1.65rem] sm:text-[1.9rem] leading-relaxed text-light-primary">
                    {gift.letterBody}
                  </p>

                  {gift.extraMessage && (
                    <p className="font-handwriting text-headline-sm text-light-secondary">
                      {gift.extraMessage}
                    </p>
                  )}

                  {resolvedVoiceUrl && (
                    <div className="rounded-xl bg-soft-lavender/45 border border-light-outline-variant/50 p-3 flex flex-col gap-2">
                      <span className="font-label text-label-sm text-light-primary">
                        Voice Message Attached ({gift.voiceMessageName || 'Personal Recording'})
                      </span>
                      <audio
                        ref={voiceAudioRef}
                        controls
                        src={resolvedVoiceUrl}
                        onPlay={() => setVoicePlaying(true)}
                        onPause={() => setVoicePlaying(false)}
                        onEnded={() => setVoicePlaying(false)}
                        className="w-full h-10"
                      />
                    </div>
                  )}

                  <div className="pt-4 border-t border-light-outline-variant/40 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-handwriting text-headline-md text-light-secondary">
                      {gift.closingMessage}
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface-variant">
                      {gift.specialDate}
                    </span>
                  </div>
                </article>
              )}
            </div>
          </section>
        )}

        {/* ==================== SCENE 4: PHOTO MEMORIES ==================== */}
        {sceneIndex === 3 && (
          <section className="flex flex-col gap-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span
                  className={`font-label text-label-sm uppercase tracking-wider ${
                    isDarkDecor ? 'text-champagne-tint' : 'text-light-secondary'
                  }`}
                >
                  Scene 4 of 6 · Polaroid Scrapbook
                </span>
                <h2
                  className={`font-display text-headline-lg ${
                    isDarkDecor ? 'text-warm-ivory' : 'text-light-primary'
                  }`}
                >
                  Captured Memories ({memories.length})
                </h2>
              </div>

              {memories.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAutoPlayGallery((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-warm-ivory border border-light-outline-variant text-light-primary font-label text-label-sm"
                  >
                    <MaterialIcon
                      name={autoPlayGallery ? 'pause' : 'play_arrow'}
                      className="text-body-sm"
                    />
                    <span>{autoPlayGallery ? 'Auto-Playing' : 'Auto-Play'}</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Previous memory"
                    onClick={() =>
                      setActivePhotoIdx((i) => (i - 1 + memories.length) % memories.length)
                    }
                    className="w-10 h-10 rounded-full bg-warm-ivory border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-soft-lavender"
                  >
                    <MaterialIcon name="chevron_left" className="text-title-md" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next memory"
                    onClick={() => setActivePhotoIdx((i) => (i + 1) % memories.length)}
                    className="w-10 h-10 rounded-full bg-warm-ivory border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-soft-lavender"
                  >
                    <MaterialIcon name="chevron_right" className="text-title-md" />
                  </button>
                </div>
              )}
            </div>

            {mode === '3d' && (
              <BirthdayThreeDStage
                gift={gift}
                sceneIndex={3}
                candlesLit={candlesLit}
                envelopeOpen={envelopeOpen}
                celebrating={celebrating}
                activePhotoIdx={activePhotoIdx}
                fireworkSignal={fireworkSignal}
                onToggleCandle={handleToggleCandle}
                onOpenEnvelope={handleOpenEnvelope}
                onSelectMemory={setActivePhotoIdx}
                onLaunchFirework={handleLaunchFirework}
              />
            )}

            {memories.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Featured Polaroid Card */}
                {(() => {
                  const current = memories[Math.min(activePhotoIdx, memories.length - 1)];
                  return (
                    <div className="lg:col-span-6 rounded-2xl bg-warm-ivory border border-champagne-gold/45 p-5 shadow-2xl flex flex-col gap-4 relative">
                      <MaterialIcon
                        name="favorite"
                        filled
                        className="absolute top-7 right-7 text-rose-pink text-headline-sm animate-float-slow z-10 drop-shadow"
                      />
                      <div className="rounded-xl overflow-hidden bg-blush-pink/25">
                        <SafeImage
                          key={current.id}
                          src={current.src}
                          alt={current.caption}
                          className="w-full h-72 sm:h-80 object-cover transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                      <div className="px-2 pb-1 flex flex-col gap-1">
                        <span className="font-mono text-mono-md text-light-secondary">
                          Memory {activePhotoIdx + 1} of {memories.length}
                        </span>
                        <h3 className="font-handwriting text-headline-md text-light-primary">
                          {current.caption || 'Cherished Moment'}
                        </h3>
                        {current.note && (
                          <p className="font-body text-body-md text-light-on-surface-variant">
                            {current.note}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })()}

                {/* Scrapbook Polaroid Grid */}
                <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {memories.map((mem, idx) => {
                    const selected = idx === activePhotoIdx;
                    const tiltClass =
                      idx % 3 === 0 ? '-rotate-2' : idx % 3 === 1 ? 'rotate-2' : '-rotate-1';
                    return (
                      <button
                        key={mem.id}
                        type="button"
                        onClick={() => {
                          setActivePhotoIdx(idx);
                          setAutoPlayGallery(false);
                        }}
                        className={`rounded-xl bg-warm-ivory p-2.5 pb-4 border transition-all text-left flex flex-col gap-2 shadow-lg ${tiltClass} ${
                          selected
                            ? 'border-2 border-light-primary ring-2 ring-champagne-gold scale-105 rotate-0'
                            : 'border-light-outline-variant/60 hover:rotate-0 hover:scale-105'
                        }`}
                      >
                        <SafeImage
                          src={mem.src}
                          alt={mem.caption}
                          className="w-full h-28 object-cover rounded-lg"
                        />
                        <span className="font-handwriting text-title-md text-light-primary truncate">
                          {mem.caption || 'Memory'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-warm-ivory/90 p-8 text-center text-light-on-surface-variant">
                No photographs uploaded yet. Add photographs inside the Personalisation Studio.
              </div>
            )}
          </section>
        )}

        {/* ==================== SCENE 5: FRIENDS & CELEBRATION ==================== */}
        {sceneIndex === 4 && (
          <section className="flex flex-col gap-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span
                  className={`font-label text-label-sm uppercase tracking-wider ${
                    isDarkDecor ? 'text-champagne-tint' : 'text-light-secondary'
                  }`}
                >
                  Scene 5 of 6 · Party Crew &amp; Wishes
                </span>
                <h2
                  className={`font-display text-headline-lg ${
                    isDarkDecor ? 'text-warm-ivory' : 'text-light-primary'
                  }`}
                >
                  Friends Celebrating {recipientFirst}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleTriggerCheer}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shadow-lg hover:bg-light-primary-container transition-colors"
              >
                <MaterialIcon name="celebration" filled className="text-champagne-gold text-body-md" />
                <span>{celebrating ? 'Cheering Loudly!' : 'Tap to Dance & Cheer'}</span>
              </button>
            </div>

            {mode === '3d' ? (
              <BirthdayThreeDStage
                gift={gift}
                sceneIndex={4}
                candlesLit={candlesLit}
                envelopeOpen={envelopeOpen}
                celebrating={celebrating}
                activePhotoIdx={activePhotoIdx}
                fireworkSignal={fireworkSignal}
                onToggleCandle={handleToggleCandle}
                onOpenEnvelope={handleOpenEnvelope}
                onSelectMemory={setActivePhotoIdx}
                onLaunchFirework={handleLaunchFirework}
              />
            ) : (
              <div className="rounded-2xl bg-warm-ivory/95 border border-champagne-gold/45 p-6 sm:p-8 shadow-xl flex flex-col items-center gap-4">
                <div className="grid grid-cols-3 gap-2 sm:gap-6 items-end justify-items-center w-full max-w-2xl">
                  <BirthdayCharacter2D character="bunny" pose="wave" className="w-28 h-28 sm:w-36 sm:h-36" />
                  <BirthdayCharacter2D character={mainCharacter} pose={troupePose} className="w-36 h-36 sm:w-44 sm:h-44" />
                  <BirthdayCharacter2D character="puppy" pose="clap" className="w-28 h-28 sm:w-36 sm:h-36" />
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {(['dance', 'wave', 'clap'] as CharacterPose[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => {
                        setTroupePose(p);
                        soundtrackPlayer.playSparkleChime();
                      }}
                      className={`px-4 py-1.5 rounded-full font-label text-label-sm capitalize transition-colors ${
                        troupePose === p
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-soft-lavender text-light-primary'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sender Celebration Video Toast (if uploaded) */}
            {resolvedMainVideoUrl && (
              <div className="rounded-2xl bg-warm-ivory border border-champagne-gold/50 p-5 sm:p-6 shadow-xl flex flex-col gap-3 text-light-primary">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MaterialIcon name="videocam" filled className="text-rose-pink text-title-md" />
                    <span className="font-display text-headline-sm">
                      Birthday Video Toast ({gift.videoFilename || 'Video Message'})
                    </span>
                  </div>
                </div>
                <video
                  controls
                  playsInline
                  src={resolvedMainVideoUrl}
                  className="w-full max-h-[360px] rounded-xl bg-black"
                />
              </div>
            )}

            {/* Personalised Birthday Wishes from Friends */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {friendWishes.map((fw) => {
                const media = resolvedFriendMedia[fw.id];
                return (
                  <article
                    key={fw.id}
                    className="rounded-2xl bg-warm-ivory border border-light-outline-variant/55 p-5 shadow-lg flex flex-col justify-between gap-4 text-light-primary"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-blush-pink/55 border border-champagne-gold/40 flex items-center justify-center overflow-hidden shrink-0">
                          <BirthdayCharacter2D character={fw.character} pose="wave" className="w-11 h-11" />
                        </div>
                        <div>
                          <h3 className="font-display text-title-lg text-light-primary">{fw.name}</h3>
                          <span className="font-label text-label-sm text-light-secondary">
                            {fw.relationship}
                          </span>
                        </div>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface">
                        “{fw.message}”
                      </p>
                    </div>

                    {media?.voiceUrl && (
                      <div className="flex flex-col gap-1 pt-2 border-t border-light-outline-variant/35">
                        <span className="font-label text-label-sm text-light-secondary">
                          Voice Wish from {fw.name}
                        </span>
                        <audio controls src={media.voiceUrl} className="w-full h-9" />
                      </div>
                    )}

                    {media?.videoUrl && (
                      <div className="flex flex-col gap-1 pt-2 border-t border-light-outline-variant/35">
                        <span className="font-label text-label-sm text-light-secondary">
                          Video Wish from {fw.name}
                        </span>
                        <video controls playsInline src={media.videoUrl} className="w-full max-h-44 rounded-lg bg-black" />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* ==================== SCENE 6: GRAND FINALE ==================== */}
        {sceneIndex === 5 && (
          <section className="flex flex-col gap-7">
            <div className="relative rounded-2xl overflow-hidden bg-[#0D1528] border border-champagne-gold/50 shadow-2xl">
              {mode === '3d' ? (
                <BirthdayThreeDStage
                  gift={gift}
                  sceneIndex={5}
                  candlesLit={candlesLit}
                  envelopeOpen={envelopeOpen}
                  celebrating={celebrating}
                  activePhotoIdx={activePhotoIdx}
                  fireworkSignal={fireworkSignal}
                  onToggleCandle={handleToggleCandle}
                  onOpenEnvelope={handleOpenEnvelope}
                  onSelectMemory={setActivePhotoIdx}
                  onLaunchFirework={handleLaunchFirework}
                  onToggleSurpriseBox={() => {
                    setSurpriseOpen((v) => !v);
                    handleLaunchFirework();
                  }}
                  surpriseOpen={surpriseOpen}
                />
              ) : (
                <div className="relative w-full h-[340px] sm:h-[420px]">
                  <FireworksCanvas active={sceneIndex === 5} burstSignal={fireworkSignal} />
                  <div className="pointer-events-none absolute top-4 left-4 right-4 flex justify-between items-center">
                    <span className="px-3.5 py-1.5 rounded-full bg-black/60 border border-champagne-gold/45 text-champagne-tint font-label text-label-sm">
                      Tap anywhere in the sky to launch fireworks!
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-2xl bg-warm-ivory border border-champagne-gold/55 p-7 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-light-primary">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <span className="font-label text-label-sm text-light-secondary uppercase tracking-widest">
                  Scene 6 of 6 · Grand Birthday Finale
                </span>
                <h2 className="font-display text-display-md text-light-primary text-balance">
                  Happy Birthday, {gift.recipientName}!
                </h2>
                <p className="font-body text-body-lg text-light-on-surface text-pretty">
                  {gift.extraMessage ||
                    'May the year ahead shine brighter than every firework in tonight’s sky.'}
                </p>
                <span className="font-handwriting text-headline-md text-light-secondary">
                  {gift.closingMessage || `Always yours, ${gift.senderName}`}
                </span>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleLaunchFirework}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-champagne-tint border border-champagne-gold text-light-primary font-label text-label-md hover:bg-champagne-gold/30 transition-colors"
                  >
                    <MaterialIcon name="flare" filled className="text-light-tertiary text-title-md" />
                    <span>Launch Fireworks</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReplayAll}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-soft-lavender border border-light-outline-variant text-light-primary font-label text-label-md hover:bg-blush-pink/50 transition-colors"
                  >
                    <MaterialIcon name="replay" className="text-body-md" />
                    <span>Replay Celebration</span>
                  </button>
                </div>
              </div>

              {/* Surprise Gift Reveal Box */}
              <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-blush-pink/55 via-champagne-tint/65 to-soft-lavender/65 border border-champagne-gold/50 p-6 flex flex-col gap-4">
                <span className="font-label text-label-sm uppercase text-light-secondary">
                  Final Keepsake Reveal
                </span>
                {!surpriseOpen ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSurpriseOpen(true);
                      handleLaunchFirework();
                    }}
                    className="w-full py-4 px-5 rounded-2xl bg-light-primary text-light-on-primary font-label text-label-md shadow-lg flex items-center justify-center gap-2 hover:bg-light-primary-container transition-colors"
                  >
                    <MaterialIcon name="redeem" filled className="text-champagne-gold text-title-lg" />
                    <span>Open Final Birthday Gift</span>
                  </button>
                ) : (
                  <div className="rounded-xl bg-warm-ivory border border-champagne-gold p-5 shadow-md flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-light-secondary uppercase">
                      Surprise Unlocked
                    </span>
                    <h3 className="font-display text-headline-sm text-light-primary">
                      {gift.surpriseTitle || 'A Weekend Escape & Celebratory Dinner'}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {gift.surpriseSubtitle || 'Crafted with love just for your birthday.'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* BOTTOM SCENE CONTROLS BAR (BACK / INDICATOR / NEXT) */}
      <div className="bg-warm-ivory/95 text-light-primary border-t border-light-outline-variant/45 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
        <button
          type="button"
          disabled={sceneIndex === 0}
          onClick={() => goToScene(sceneIndex - 1)}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-sm disabled:opacity-40 hover:bg-soft-lavender transition-colors min-h-[44px]"
        >
          <MaterialIcon name="arrow_back" className="text-body-md" />
          <span>Previous Scene</span>
        </button>

        <span className="font-label text-label-sm text-light-secondary text-center">
          Scene {sceneIndex + 1} of {SCENES.length} · {activeSceneMeta.title}
        </span>

        {sceneIndex < SCENES.length - 1 ? (
          <button
            type="button"
            onClick={() => goToScene(sceneIndex + 1)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shadow-md hover:bg-light-primary-container transition-colors min-h-[44px]"
          >
            <span>Next Scene</span>
            <MaterialIcon name="arrow_forward" className="text-body-md text-champagne-gold" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReplayAll}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-champagne-gold text-light-on-background font-label text-label-sm shadow-md hover:opacity-90 transition-opacity min-h-[44px]"
          >
            <MaterialIcon name="replay" className="text-body-md" />
            <span>Replay Story</span>
          </button>
        )}
      </div>
    </div>
  );
};
