import React from 'react'
import { Composition } from 'remotion'
import { AntartechFlow } from './AntartechFlow'
import { DURATION, FPS, H, W } from './theme'

export const RemotionRoot: React.FC = () => (
  <>
    {/* Standalone: grainy brand backdrop + inset frame. */}
    <Composition id="AntartechFlow" component={AntartechFlow} durationInFrames={DURATION} fps={FPS} width={W} height={H} />
    {/* Website embed: frame content only (the site's band supplies the backdrop). Matches the standalone frame's inner size. */}
    <Composition
      id="AntartechFlowEmbed"
      component={AntartechFlow}
      defaultProps={{ embed: true }}
      durationInFrames={DURATION}
      fps={FPS}
      width={W - 88}
      height={H - 88}
    />
  </>
)
