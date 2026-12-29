import {Button, Card} from 'kinu';

export function Demo() {
  return (
    <Card style={{maxWidth: '20rem'}}>
      <h3 style={{margin: 0}}>Team plan</h3>
      <p>Unlimited projects for up to ten people.</p>
      <Button>Upgrade</Button>
    </Card>
  );
}

export const code = `<Card>
  <h3>Team plan</h3>
  <p>Unlimited projects for up to ten people.</p>
  <Button>Upgrade</Button>
</Card>`;

export default {Demo, code};
