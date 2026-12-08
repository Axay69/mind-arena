import type { ComponentType } from 'react';
import {
  colorLinkConfig,
  equationLightsConfig,
  pointGomokuConfig,
  type GameConfig,
} from '@mind-arena/shared';
import { EquationLightsView } from './equation-lights/EquationLightsView';
import { PointGomokuView } from './point-gomoku/PointGomokuView';
import { ColorLinkView } from './color-link/ColorLinkView';

export interface RegisteredGame {
  config: GameConfig;
  Component: ComponentType<{ onQuit: () => void }>;
}

export const GAME_REGISTRY: RegisteredGame[] = [
  {
    config: equationLightsConfig,
    Component: EquationLightsView,
  },
  {
    config: pointGomokuConfig,
    Component: PointGomokuView,
  },
  {
    config: colorLinkConfig,
    Component: ColorLinkView,
  },
];

export const VISIBLE_GAMES = GAME_REGISTRY.filter(
  (g) => g.config.enabled && g.config.showInLobby
);
