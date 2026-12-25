/* Fast-changing values shared by the scroll handler and the two canvases.
   They change every frame, so they live outside React state on purpose. */
export const stage = {
  mx: 0, // pointer, -0.5 to 0.5
  my: 0,
  prog: 0, // position between particle shapes
  alpha: 0, // particle strength
  wave: 0, // seconds left of waving
  talk: 0, // seconds left of talking
  think: false,
  burst: false, // set to true to fire sparkles once
};

export const greet = () => {
  stage.wave = 1.8;
  stage.burst = true;
};

export const MOBILE = '(max-width: 820px)';
export const isMobile = () => matchMedia(MOBILE).matches;
export const isReduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
