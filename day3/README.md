# [day 3](src/main.rs) - Rust

Install: `cargo install --path .`

Usage: `day2  [-h/--help] [-1/--part1] [-2/--part2] [-d/--debug] [filename]`

Stats:
- LOC: 53 (67 w/ blank & comment)
    - Solution: 15
    - CLI / parts / debug boilerplate: 38
- Complexity: Time O(n^4) probably?, space O(n^2)
- Runtime: ~35ms on my input.txt

Notes:
- I did not account for malformed input at all
- It is annoying in Rust to read from file or stdin as they are different types and I would have to deal with `Box<dyn BufRead>` which I don't want to do
