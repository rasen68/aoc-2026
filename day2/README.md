# [day 2](src/day2.ts) - TypeScript

Install: `npm run build; npm install -g .`

Usage: `day2 [-V/--version] [-h/--help] [-1/--part1] [-2/--part2] [-d/--debug] [filename or - for stdin]`

Stats:
- LOC: 106 (116 w/ blank & comment)
    - Solution: 40
    - Typescript boilerplate: 19
    - CLI / parts / debug boilerplate: 47
- Complexity: Time O(n), space O(n)
- Runtime: ~90ms on my input.txt

Notes:
- Technically runs in O(n + c), where c is the number of colors
- There is definitely a much easier way of doing part 2, but I am lazy and it wouldn't technically be asymptotically faster I don't believe
- Technically didn't have to `toColor`, since we throw anyway and we could just `as Color` and error at solve-time, but this way is
