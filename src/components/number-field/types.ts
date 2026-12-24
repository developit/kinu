import type {BaseProps, SimpleComponentProps} from '../../types/component-props';

export interface NumberFieldOwnProps extends BaseProps {}

/**
 * NumberField forwards every native `<input>` attribute (`min`, `max`, `step`,
 * `value`, `defaultValue`, `disabled`, `name`, …) to the underlying control.
 */
export type NumberFieldProps = SimpleComponentProps<'input', NumberFieldOwnProps>;
