export type PendulumQuestion = string | { text: string; link?: string };

export type PendulumColors = {
  bg: string;
  ink: string;
  paper: string;
  tile: string;
  bg2: string;
};

export type PendulumOptions = {
  questions: PendulumQuestion[];
  answer: string;
  answerLink?: string;
  colors: PendulumColors;
  wipe?: boolean;
  speed?: number;
  tileScale?: number;
  letters?: string;
  logo?: string;
  uppercase?: boolean;
};

export type Pendulum = {
  update(next?: Partial<PendulumOptions>): void;
  destroy(): void;
};

export declare const DEFAULTS: PendulumOptions;

export declare function createPendulum(
  el: HTMLElement,
  options?: Partial<PendulumOptions>,
): Pendulum;

