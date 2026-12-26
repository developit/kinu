import {Item, SwipeAction, SwipeItem, toast} from 'kinu';
import {useState} from 'preact/hooks';

export function Demo() {
  const [mail, setMail] = useState(['Weekly report', 'Lunch on Friday?', 'Your receipt']);
  const archive = (subject: string) => {
    setMail(mail.filter((m) => m !== subject));
    toast.show(`Archived “${subject}”`);
  };
  return (
    <div style={{width: '100%', maxWidth: '24rem'}}>
      {mail.map((subject) => (
        <SwipeItem key={subject}>
          <SwipeAction onClick={() => toast.show(`Pinned “${subject}”`)}>Pin</SwipeAction>
          <Item onClick={() => toast.show(`Opened “${subject}”`)}>{subject}</Item>
          <SwipeAction onClick={() => archive(subject)}>Archive</SwipeAction>
        </SwipeItem>
      ))}
    </div>
  );
}

export const code = `<SwipeItem>
  <SwipeAction onClick={pin}>Pin</SwipeAction>
  <Item href="/mail/1">Weekly report</Item>
  <SwipeAction onClick={archive}>Archive</SwipeAction>
</SwipeItem>`;

export default {Demo, code};
