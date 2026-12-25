import {createButtonOrLink} from '../../lib/create-simple-component';
import {stopClick} from '../../lib/stop-click';
import type {ItemFieldProps, ItemOwnProps} from './types';
import './style.css';

const ItemBase = createButtonOrLink<ItemOwnProps>('item', {tabIndex: -1});

/* The surrounding menu closes on any click that reaches the document, because
 * its dialog has command="close". Native label→control activation runs on the
 * same click and is unaffected. */
const ItemField = (props: ItemFieldProps) => (
  // biome-ignore lint/a11y/noLabelWithoutControl: the control is one of its children
  <label tabIndex={-1} {...props} k="item" onClick={stopClick(props.onClick)} />
);

type ItemComponent = typeof ItemBase & {Field: typeof ItemField};

export const Item = ItemBase as ItemComponent;
Item.Field = ItemField;
