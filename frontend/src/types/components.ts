import { type ReactNode } from 'react';

export interface BaseComponentProps {
  className?: string;
  children?: ReactNode;
}

export interface WithAnimationProps {
  animate?: boolean;
  animateOnMount?: boolean;
  delay?: number;
}

export interface ChartProps<T = any> {
  data: T[];
  height?: number | string;
  width?: number | string;
  className?: string;
}
