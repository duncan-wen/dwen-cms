"use client";

import { AnimationFigure } from "../animation-figure";
import { SCENE_FPS, SCENE_HEIGHT, SCENE_WIDTH } from "../job-shifts-animation/scene-kit";
import { GATEWAY_CAPTION, GATEWAY_STEPS } from "./gateway";
import { GATEWAY_SECONDS, GatewayScene } from "./gateway-scene";

/**
 * The gateway Animation, placed in a Post body as `<GatewayAnimation />`: three teams' model calls
 * all pass through one AI Gateway that books each to its team, turns back a call to a model the
 * team may not use, and stops an agent whose budget has run out.
 */
export function GatewayAnimation() {
  return (
    <AnimationFigure
      scene={GatewayScene}
      width={SCENE_WIDTH}
      height={SCENE_HEIGHT}
      fps={SCENE_FPS}
      durationInFrames={GATEWAY_SECONDS * SCENE_FPS}
      steps={GATEWAY_STEPS}
      caption={GATEWAY_CAPTION}
    />
  );
}
