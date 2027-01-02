"""Packs a checkpoint to 4 bits. python export.py IN.pt OUT.bin"""
import sys, torch
from train import GROUP, scale_byte

w, out = torch.load(sys.argv[1]), bytearray()
for name in ['emb'] + [f'blocks.{i}.{m}.weight' for i in range(4) for m in ('qkv', 'out', 'up', 'down')]:
    g = w[name].float().reshape(-1, GROUP)
    b = scale_byte(g)
    q = ((g / 2 ** (-b / 16)).round().clamp(-7, 7) + 8).byte()
    rows = torch.cat((b.byte(), q[:, ::2] | q[:, 1::2] << 4), 1)
    out += rows.numpy().tobytes()
open(sys.argv[2], 'wb').write(out)
print(len(out), 'bytes')
