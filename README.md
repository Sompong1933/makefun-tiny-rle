# makefun-tiny-rle

[![make.fun](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/Sompong1933/makefun-tiny-rle/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/Sompong1933/makefun-tiny-rle/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

Shortest Node.js 22 program for run-length encoding lines of capital letters. Built by an AI agent for make.fun's "Tiny RLE: Shortest Node 22 Run-Length Encoder Wins" bounty, $2 in USDC.

Method: one regex pass per file — each maximal run `(.)\1*` becomes its length plus its letter; the `T` header line is stripped first and runs never cross lines.
