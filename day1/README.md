# day 1 - Python

Install: `pipx install .` or `uv tool install .`

Usage: usage: `day1 [-h/--help] [-1/--part1] [-2/--part2] [-d/--debug] [filenameor - for stdin]`

Stats:
- LOC: 33 (44 w/ blank & comment)
    - Solution: 10
    - CLI / parts / debug boilerplate: 23
- Complexity: Time O(n log n), space O(n)
- Runtime: ~80ms on my input.txt

Notes:
- Hatchling is technically not stdlib, but it does not require an install and I much prefer it to setuptools
