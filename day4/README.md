# [day 4](Program.cs) - C#

Install: `dotnet tool install --global --add-source ./nupkg day4`

Usage: `day4 [-1/--part1] [-2/--part2] [-d/--debug] filename`

Stats:
- LOC: 70 (76 w/ blank & comment)
    - Solution: 25
    - CLI / parts / debug boilerplate: 45
- Complexity: Time O(n k^2), n = lines & k = length of lines
- Runtime: ~90ms on my input.txt

Notes:
- There is an optimization for not needing to check some of the line when the length you're trying > half of the line total length
- I did not do anything nice for the CLI whatsoever
