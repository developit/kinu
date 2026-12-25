import {createSimpleComponent} from '../../lib/create-simple-component';
import type {TimelineEntryOwnProps, TimelineOwnProps} from './types';
import './style.css';

export const Timeline = createSimpleComponent<'ol', TimelineOwnProps>(
  'timeline',
  'ol',
);

export const TimelineEntry = createSimpleComponent<'li', TimelineEntryOwnProps>(
  'timeline-entry',
  'li',
);
