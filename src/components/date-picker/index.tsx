import {installArrowKeys} from '../../lib/arrow-keys';
import type {DatePickerProps} from './types';
import './style.css';

/* A radio group is one Tab stop by itself, and checkboxes aren't. So while focus
 * is on a day, Tab skips the others. Tabbing in goes to the first picked one.
 * Firefox puts Tab on anything that scrolls, hence the tabIndex on the picker. */
const rove = ({type, currentTarget: picker, target, relatedTarget}: any) => {
  for (const day of picker.querySelectorAll('input')) {
    day.tabIndex = -(type === 'focusin' && target !== picker && day !== target);
    if (day.checked && !picker.contains(relatedTarget) && target.matches(':focus-visible')) return day.focus();
  }
};

/* toLocaleDateString makes a formatter per call, which took 25 ms for a year. */
const text = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat([], {timeZone: 'UTC', ...options}).format;

/* Every day is a native input: radios for one date, checkboxes for a range. They
 * sit in a single scrolling grid, where CSS works out each one's column. */
export function DatePicker({value, min, max, name, disabled, onChange, ...props}: DatePickerProps) {
  installArrowKeys();
  const range = Array.isArray(value);
  const cells = [];
  const full = text({dateStyle: 'full'});
  const date = new Date(min);
  for (let i = 0, day: string; (day = date.toISOString().slice(0, 10)) <= max; date.setTime(+date + 864e5)) {
    const style = {'--k-day': +date / 864e5};
    if (i < 7) cells.push(<abbr aria-hidden style={style}>{text({weekday: 'narrow'})(date)}</abbr>);
    if (!i++ || day.endsWith('01')) cells.push(<b>{text({month: 'long', year: 'numeric'})(date)}</b>);
    cells.push(
      <input
        type={range ? 'checkbox' : 'radio'}
        name={name}
        value={day}
        checked={value?.includes(day)}
        disabled={disabled?.(day)}
        aria-label={full(date)}
        data-day={+day.slice(8)}
        style={style}
      />,
    );
  }
  return (
    <div
      tabIndex={-1}
      {...props}
      k="date-picker"
      onFocusIn={rove}
      onFocusOut={rove}
      onChange={({target}: any) =>
        (onChange as any)?.(!range ? target.value : value.length === 1 ? [...value, target.value].sort() : [target.value])
      }
    >
      {cells}
    </div>
  );
}
