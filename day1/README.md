# [day 1](src/day1.py) - Python

Install: `pipx install .` or `uv tool install .`

Usage: `day1 [-h/--help] [-1/--part1] [-2/--part2] [-d/--debug] {filename or - for stdin}`

Stats:
- LOC: 33 (44 w/ blank & comment)
    - Solution: 10
    - CLI / parts / debug boilerplate: 23
- Complexity: Time O(n log n), space O(n)
- Runtime: ~80ms on my input.txt

Notes:
- Hatchling is technically not stdlib, but it does not require an install and I much prefer it to setuptools
- I know we could do O(n log m) where m is the number of min/max ids to return (in the puzzle's case 3) if we use some kind of heap or O(n * d) with radix sort where d is digits, but there was no need for this I decided. I tried to hand-roll an solution without sorting, but it was quite slow.
