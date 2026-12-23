import React from "react";
import { Composition } from "remotion";
import { SovStackLaunch } from "./SovStackLaunch";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SovStackLaunch"
      component={SovStackLaunch}
      durationInFrames={600}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
