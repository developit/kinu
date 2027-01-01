# The model in the agent demo

`/chat` runs a language model that was trained from scratch for that one page. It
knows a tea timer and seven kinds of step, and nothing else.

| | |
| --- | --- |
| Weights | 917,504, in 4 layers of 128 with 4 heads |
| Download | 487 kB, at 4 bits a weight |
| Vocabulary | 1,014 pieces of text and 10 markers |
| Trained on | made-up conversations, on a 4 core CPU |

## How it was made

1. `recipes.ts` holds the code it learns by heart, such as the cat.
2. `data.ts` invents conversations. An expert that always knows what to do answers
   them with the same tools the page uses, so the model trains on exactly what it
   will read.
3. `vocab.ts` picks the vocabulary, and `encode.ts` writes conversations as tokens.
4. `train.py` trains it, and then again with the weights rounded to 4 bits, so that
   it learns to live with the rounding.
5. `export.py` packs it into `src/agent/leaf.bin`.
6. `check.ts` counts how often its calls match the expert's, on conversations it
   hasn't seen, through the same code that runs it in the page.

```bash
node vocab.ts > vocab.json && cp vocab.json ../src/agent/
for i in 1 2 3 4 5 6 7 8; do node encode.ts 50000 $i /tmp/$i.bin; done
python train.py 28 /tmp/a.pt /tmp/?.bin
QAT=1 RESUME=/tmp/a.pt LR=2e-3 python train.py 18 /tmp/b.pt /tmp/?.bin
python export.py /tmp/b.pt ../src/agent/leaf.bin
node check.ts ../src/agent/leaf.bin 200
```

The page runs it with `src/agent/model.c`, compiled to WASM SIMD. The command to build
that is at the top of the file, and needs nothing but clang and lld.

Changing the starter project or a tool's output in `src/agent/project.ts` means
training again, since the model only copes with what it has seen.

When it does something silly, look at what the expert in `data.ts` would have shown
it. Then go on from the last checkpoint for 10 minutes, rather than starting over.
Copying names and numbers out of a message comes last, about ten minutes in.
