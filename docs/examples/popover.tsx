import {
  Button,
  DropdownMenuItem,
  Input,
  Label,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
  Separator,
} from 'kinu';

export function Demo() {
  return (
    <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap'}}>
      <Popover>
        <PopoverTrigger>
          <Button variant="outline">Dimensions</Button>
        </PopoverTrigger>
        <PopoverContent aria-label="Dimensions">
          <div style={{display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '1rem'}}>
            <p style={{margin: 0, fontWeight: 500}}>Set dimensions</p>
            <div style={{display: 'grid', gridTemplateColumns: 'auto 1fr', alignItems: 'center', gap: '0.5rem 0.75rem'}}>
              <Label htmlFor="pop-w">Width</Label>
              <Input id="pop-w" type="number" value="320" size="sm" />
              <Label htmlFor="pop-h">Height</Label>
              <Input id="pop-h" type="number" value="240" size="sm" />
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger>
          <Button variant="outline">Adaptive ↕</Button>
        </PopoverTrigger>
        <PopoverContent mobile="drawer" aria-label="Pick a color">
          <div style={{padding: '0.5rem'}}>
            <p style={{margin: '0.5rem 0.5rem 0.75rem', fontWeight: 500}}>
              Pick a color
            </p>
            <Separator />
            {['Red', 'Orange', 'Green', 'Blue', 'Purple'].map((color) => (
              <DropdownMenuItem key={color}>{color}</DropdownMenuItem>
            ))}
            <Separator />
            <div style={{padding: '0.25rem'}}>
              <PopoverClose>
                <Button variant="outline" size="sm" style={{width: '100%'}}>
                  Done
                </Button>
              </PopoverClose>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <Popover interest>
        <PopoverTrigger>
          <Button variant="link">@kinu</Button>
        </PopoverTrigger>
        <PopoverContent>
          <div style={{padding: '0.75rem 1rem', maxWidth: '16rem'}}>
            <p style={{margin: 0, fontWeight: 500}}>kinu</p>
            <p style={{margin: '0.25rem 0 0', fontSize: '0.875rem'}}>
              Hover, focus or long-press the trigger: no click needed.
            </p>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

export const code = `{/* Standard popover */}
<Popover>
  <PopoverTrigger><Button>Dimensions</Button></PopoverTrigger>
  <PopoverContent>...</PopoverContent>
</Popover>

{/* Adaptive: popover on desktop, drawer on mobile */}
<Popover>
  <PopoverTrigger><Button>Pick color</Button></PopoverTrigger>
  <PopoverContent mobile="drawer">...</PopoverContent>
</Popover>

{/* Hover card: opens on interest (hover, focus, long-press) */}
<Popover interest>
  <PopoverTrigger><a href="/u/kinu">@kinu</a></PopoverTrigger>
  <PopoverContent>...</PopoverContent>
</Popover>`;

export default {Demo, code};
