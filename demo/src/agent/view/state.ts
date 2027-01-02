import {signal} from '@preact/signals';

/** Which half shows where there's only room for one. */
export const pane = signal<'chat' | 'app'>('chat');
export const tab = signal<'preview' | 'files' | 'changes'>('preview');
