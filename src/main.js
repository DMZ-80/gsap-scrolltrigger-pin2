import './style.scss';
import Lenis from 'lenis';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';

/**
 * Lenis ページスクロールの制御
 */
const lenis = new Lenis({
  duration: 2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true,
});

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {

  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);



gsap.registerPlugin(ScrollTrigger);

window.addEventListener('DOMContentLoaded', () => {

  document.querySelector('main').style.opacity = '';

  const panels = gsap.utils.toArray('.section-inner');
  const mm = gsap.matchMedia();

  panels.forEach((v, i) => {

    mm.add('(min-width: 821px)', () => {

      // 1つのタイムラインでパネル全体の固定とアニメーションを管理
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: v,
          start: 'top top+=15%',
          end: '+=140%',// 固定期間の設定
          pin: true,
          //pinSpacing: true,
          scrub: true,
          markers: false,
        }
      });

      // フェードイン
      tl.from(v.querySelector('.section-contents'), {
        y: '10%',
        opacity: 0,
        scale: 1.2,
        duration: 1
      });

      // 固定：静止状態を維持
      tl.to({}, {
        duration: 1
      });

      // フェードアウト
      if (i < panels.length - 1) {

        tl.to(v, {
          scale: 0.8,
          opacity: 0,
          duration: 1,
          ease: 'power2.in'
        });
      }
    });

    // モバイル用のアニメーション 568px以下の場合はScrollTriggerは解除
    mm.add('(min-width: 569px) and (max-width: 820px) and (orientation: portrait)', () => {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: v,
          start: 'top top+=8%',
          end: '+=140%',// 固定期間の設定
          pin: true,
          //pinSpacing: true,
          scrub: true,
          markers: false,
        }
      });

      // フェードイン
      tl.from(v.querySelector('.section-contents'), {
        y: '10%',
        opacity: 0,
        scale: 1.2,
        duration: 1
      });

      // 固定：静止状態を維持
      tl.to({}, {
        duration: 1
      });

      // フェードアウト
      if (i < panels.length - 1) {

        tl.to(v, {
          scale: 0.8,
          opacity: 0,
          duration: 1,
          ease: 'power2.in'
        });
      }
    });
  });
});