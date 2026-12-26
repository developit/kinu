// @vitest-environment jsdom
import {describe, expect, it} from 'vitest';
import {render} from 'preact';
import {useState} from 'preact/hooks';
import {createSimpleComponent} from '../lib/create-simple-component';
import {Avatar} from '../components/avatar';
import {Button} from '../components/button';
import {
  Carousel,
  CarouselContent,
  CarouselNext,
  CarouselPrevious,
} from '../components/carousel';
import {ChipButton} from '../components/chip';
import {DialogContent} from '../components/dialog';
import {DrawerContent} from '../components/drawer';
import {Input} from '../components/input';
import {Item, ItemField} from '../components/item';
import {Popover, PopoverContent, PopoverTrigger} from '../components/popover';
import {SheetContent} from '../components/sheet';
import {Split, SplitHandle} from '../components/split';

type Obj<T> = {current: T | null};

function scratch() {
  const el = document.createElement('div');
  document.body.appendChild(el);
  return el;
}

const Plain = createSimpleComponent<'div', object>('plain', 'div');
const WithDefaults = createSimpleComponent<'div', object>('with-defaults', 'div', {
  tabIndex: -1,
});

describe('createSimpleComponent ref forwarding', () => {
  const variants: Array<[string, typeof Plain]> = [
    ['plain', Plain],
    ['with defaultProps', WithDefaults],
  ];
  for (const [label, C] of variants) {
    describe(label, () => {
      it('attaches an object ref to the DOM element', () => {
        const ref: Obj<HTMLDivElement> = {current: null};
        render(<C ref={ref} />, scratch());
        expect(ref.current).toBeInstanceOf(HTMLDivElement);
        expect(ref.current?.getAttribute('k')).toBe(C.displayName);
      });

      it('detaches an object ref on unmount', () => {
        const root = scratch();
        const ref: Obj<HTMLDivElement> = {current: null};
        render(<C ref={ref} />, root);
        render(null, root);
        expect(ref.current).toBe(null);
      });

      it('calls a callback ref with the element, then with null', () => {
        const root = scratch();
        const calls: unknown[] = [];
        // Returns a number, not a cleanup — a common shape that must not be
        // mistaken for one.
        render(<C ref={(el: HTMLDivElement | null) => calls.push(el)} />, root);
        render(null, root);
        expect(calls[0]).toBeInstanceOf(HTMLDivElement);
        expect(calls[1]).toBe(null);
      });

      it('runs the cleanup returned by a callback ref instead of calling it with null', () => {
        const root = scratch();
        const calls: unknown[] = [];
        let cleaned = 0;
        render(
          <C
            ref={(el: HTMLDivElement) => {
              calls.push(el);
              return () => {
                cleaned++;
              };
            }}
          />,
          root,
        );
        render(null, root);
        expect(calls).toHaveLength(1);
        expect(cleaned).toBe(1);
      });

      it('picks up a ref that only arrives on a later render', () => {
        const root = scratch();
        const ref: Obj<HTMLDivElement> = {current: null};
        let show!: (v: boolean) => void;
        function App() {
          const [on, set] = useState(false);
          show = set;
          return <C ref={on ? ref : undefined} />;
        }
        render(<App />, root);
        expect(ref.current).toBe(null);
        show(true);
        render(<App />, root);
        expect(ref.current).toBeInstanceOf(HTMLDivElement);
      });

      it('follows a ref swapped between renders', () => {
        const root = scratch();
        const a: Obj<HTMLDivElement> = {current: null};
        const b: Obj<HTMLDivElement> = {current: null};
        let swap!: (v: boolean) => void;
        function App() {
          const [useB, set] = useState(false);
          swap = set;
          return <C ref={useB ? b : a} />;
        }
        render(<App />, root);
        expect(a.current).toBeInstanceOf(HTMLDivElement);
        swap(true);
        render(<App />, root);
        expect(b.current).toBeInstanceOf(HTMLDivElement);
        expect(a.current).toBe(null);
      });

      it('keeps the ref attached across unrelated updates', () => {
        const root = scratch();
        const ref: Obj<HTMLDivElement> = {current: null};
        let bump!: (n: number) => void;
        function App() {
          const [n, set] = useState(0);
          bump = set;
          return <C ref={ref} title={String(n)} />;
        }
        render(<App />, root);
        const el = ref.current;
        bump(1);
        render(<App />, root);
        expect(ref.current).toBe(el);
        expect(el?.isConnected).toBe(true);
      });

      it('does not render ref as an attribute', () => {
        const root = scratch();
        render(<C ref={{current: null}} />, root);
        expect(root.innerHTML).not.toContain('ref=');
      });
    });
  }

  it('follows a polymorphic tag swap', () => {
    const root = scratch();
    const ref: Obj<any> = {current: null};
    let setHref!: (v: string | undefined) => void;
    function App() {
      const [href, set] = useState<string | undefined>(undefined);
      setHref = set;
      return <Button ref={ref} href={href} />;
    }
    render(<App />, root);
    expect(ref.current?.tagName).toBe('BUTTON');
    setHref('/x');
    render(<App />, root);
    expect(ref.current?.tagName).toBe('A');
    expect(ref.current?.isConnected).toBe(true);
  });

  it('does not leak ref or k back onto the caller props object', () => {
    const props = {title: 'x'};
    render(<Plain {...props} ref={{current: null}} />, scratch());
    expect(Object.keys(props)).toEqual(['title']);
  });
});

describe('component ref forwarding', () => {
  const cases: Array<[string, (ref: Obj<any>) => any, string]> = [
    ['Input', (ref) => <Input ref={ref} />, 'INPUT'],
    ['Item', (ref) => <Item ref={ref} />, 'BUTTON'],
    ['ItemField', (ref) => <ItemField ref={ref} />, 'LABEL'],
    ['ChipButton', (ref) => <ChipButton ref={ref} />, 'BUTTON'],
    ['Avatar', (ref) => <Avatar ref={ref} alt="a" />, 'IMG'],
    ['DialogContent', (ref) => <DialogContent ref={ref} />, 'DIALOG'],
    ['DrawerContent', (ref) => <DrawerContent ref={ref} />, 'DIALOG'],
    ['SheetContent', (ref) => <SheetContent ref={ref} />, 'DIALOG'],
    ['PopoverContent', (ref) => <PopoverContent ref={ref} />, 'DIALOG'],
    ['CarouselPrevious', (ref) => <CarouselPrevious ref={ref} />, 'BUTTON'],
    ['CarouselNext', (ref) => <CarouselNext ref={ref} />, 'BUTTON'],
    [
      'CarouselContent',
      (ref) => (
        <Carousel>
          <CarouselContent ref={ref} />
        </Carousel>
      ),
      'DIV',
    ],
    [
      'SplitHandle',
      (ref) => (
        <Split>
          <SplitHandle ref={ref} />
        </Split>
      ),
      'INPUT',
    ],
  ];

  for (const [name, mount, tag] of cases) {
    it(`${name} forwards ref to its ${tag} element`, () => {
      const root = scratch();
      const ref: Obj<HTMLElement> = {current: null};
      render(mount(ref), root);
      expect(ref.current).toBeInstanceOf(HTMLElement);
      expect(ref.current?.tagName).toBe(tag);
    });
  }

  it('a trigger forwards ref to the child it decorates', () => {
    const root = scratch();
    const ref: Obj<HTMLElement> = {current: null};
    render(
      <Popover>
        <PopoverTrigger ref={ref}>
          <button type="button">Open</button>
        </PopoverTrigger>
        <PopoverContent />
      </Popover>,
      root,
    );
    expect(ref.current?.tagName).toBe('BUTTON');
  });
});
