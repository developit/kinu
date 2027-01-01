import {DatePicker} from 'kinu';
import {useState} from 'preact/hooks';

/** Starts on a disabled Monday, with a picked day that's out of reach. */
export function Demo() {
  const [range, setRange] = useState(['2026-12-01']);
  return (
    <>
      <button>Before</button>
      <DatePicker
        role="group"
        aria-label="Range"
        min="2027-02-01"
        max="2027-12-31"
        disabled={(day) => new Date(day).getUTCDay() === 1}
        value={range}
        onChange={setRange}
        style={{'--k-week-start': 1}}
      />
      <button onClick={() => setRange([])}>Clear</button>
      <output>{range.join(' ')}</output>
      <form>
        <DatePicker role="group" aria-label="Form" min="2027-02-10" max="2027-03-09" name="day" />
      </form>
    </>
  );
}
