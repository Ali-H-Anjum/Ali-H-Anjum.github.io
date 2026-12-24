---
title: "First results: LoRA on dysarthric speech"
date: 2026-12-24
project: Dysarthric speech recognition
---
**Question:** Can LoRA adaptation help Whisper understand one dysarthric speaker?

**Setup:** whisper-small.en, 35 training sentences, 15 unseen test sentences, 5 seeds.

**Result:** WER (errors capped per sentence) went from 85.7% to 78.7% at 15 epochs and 82.6% at 10 epochs. Repetition loops disappeared on the test sentences.

**Honest take:** most words are still wrong. With 15-sentence training sets, which sentences I picked showed no detectable effect.

**Limits:** one speaker, one take per sentence, lying down only.

**Next:** collect more recordings and compare other speech models.
