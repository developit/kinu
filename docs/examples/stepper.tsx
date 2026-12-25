import {Stepper} from 'kinu';

export function Demo() {
  return (
    <Stepper>
      <li>Cart</li>
      <li>Shipping</li>
      <li aria-current="step">Payment</li>
      <li>Review</li>
    </Stepper>
  );
}

export const code = `<Stepper>
  <li>Cart</li>
  <li aria-current="step">Payment</li>
  <li>Review</li>
</Stepper>`;

export default {Demo, code};
