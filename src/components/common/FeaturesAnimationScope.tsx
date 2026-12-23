import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';

interface FeaturesAnimationScopeProps {
  children: React.ReactNode;
}

export const FeaturesAnimationScope: React.FC<FeaturesAnimationScopeProps> = ({ children }) => {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const isFeaturesRoute = location.pathname.startsWith('/features');

  useEffect(() => {
    const main = document.getElementById('main-content');
    if (!main) return;

    main.classList.toggle('features-animation-scope', isFeaturesRoute);
    if (!isFeaturesRoute || shouldReduceMotion || !('IntersectionObserver' in window)) {
      main.querySelectorAll('.feature-reveal-ready, .feature-card-reveal, .feature-image-reveal')
        .forEach((element) => element.classList.remove(
          'feature-reveal-ready',
          'feature-card-reveal',
          'feature-image-reveal',
          'feature-is-visible'
        ));
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('feature-is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    const enhance = () => {
    const root = main.querySelector(':scope > div') || main;

      root.querySelectorAll<HTMLElement>('h1, h2, h3, p, section, picture').forEach((element) => {
        if (element.closest('[aria-hidden="true"]') || element.closest('.feature-reveal-ready')) return;
        if (element.tagName === 'H1' || element.tagName === 'H2' || element.tagName === 'H3') {
          if (element.getAttribute('style')) return;
        }
        element.classList.add('feature-reveal-ready');
        observer.observe(element);
      });

      root.querySelectorAll<HTMLElement>('picture').forEach((element) => {
        if (element.querySelector('img')) {
          element.classList.add('feature-image-reveal');
          observer.observe(element);
        }
      });

      root.querySelectorAll<HTMLElement>('div, section').forEach((element) => {
        const style = window.getComputedStyle(element);
        if (style.display !== 'grid') return;

        Array.from(element.children).forEach((child, index) => {
          const card = child as HTMLElement;
          if (card.getAttribute('style') || card.closest('[aria-hidden="true"]')) return;
          if (!card.querySelector('h2, h3, p, picture')) return;
          card.classList.add('feature-card-reveal');
          card.style.setProperty('--feature-stagger', `${Math.min(index * 80, 320)}ms`);
          observer.observe(card);
        });
      });
    };

    frame = window.requestAnimationFrame(enhance);
    const mutationObserver = new MutationObserver(() => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(enhance);
    });
    mutationObserver.observe(main, { childList: true, subtree: true });

    return () => {
      window.cancelAnimationFrame(frame);
      mutationObserver.disconnect();
      observer.disconnect();
      main.classList.remove('features-animation-scope');
      main.querySelectorAll('.feature-reveal-ready, .feature-card-reveal, .feature-image-reveal')
        .forEach((element) => element.classList.remove(
          'feature-reveal-ready',
          'feature-card-reveal',
          'feature-image-reveal',
          'feature-is-visible'
        ));
    };
  }, [isFeaturesRoute, location.pathname, shouldReduceMotion]);

  return <>{children}</>;
};
