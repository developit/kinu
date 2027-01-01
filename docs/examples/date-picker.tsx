import {DatePicker} from 'kinu';
import {useState} from 'preact/hooks';

const weekend = (day: string) => new Date(day).getUTCDay() % 6 === 0;

export function Demo() {
  const [day, setDay] = useState('2027-03-16');
  const [stay, setStay] = useState(['2027-01-28', '2027-02-09']);
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', gap: '1.5rem'}}>
      <DatePicker
        role="group"
        aria-label="Stay"
        min="2027-01-04"
        max="2027-12-31"
        value={stay}
        onChange={setStay}
        style={{flex: '1 1 17rem', maxWidth: '21rem'}}
      />
      <DatePicker
        role="group"
        aria-label="Delivery"
        name="delivery"
        min="2027-01-04"
        max="2027-06-30"
        disabled={weekend}
        value={day}
        onChange={setDay}
        style={{flex: '1 1 17rem', maxWidth: '21rem'}}
      />
    </div>
  );
}

export const code = `const [stay, setStay] = useState([]);

<DatePicker
  role="group"
  aria-label="Stay"
  min="2027-01-04"
  max="2027-12-31"
  value={stay}
  onChange={setStay}
/>

<DatePicker
  role="group"
  aria-label="Delivery"
  name="delivery"
  min="2027-01-04"
  max="2027-06-30"
  disabled={(day) => new Date(day).getUTCDay() % 6 === 0}
  value={day}
  onChange={setDay}
/>`;

export default {Demo, code};
