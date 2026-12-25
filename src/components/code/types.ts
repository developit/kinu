import type {BaseProps, SimpleComponentProps} from '../../types/component-props';

export interface CodeOwnProps extends BaseProps {}

export type CodeProps = SimpleComponentProps<'code', CodeOwnProps>;
