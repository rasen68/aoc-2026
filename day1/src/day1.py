import sys
import argparse
from math import prod

# time O(n log n), space O(n)
# O(n) is obviously possible, and I tried it, but it wasn't actually faster
# since it was not optimized at all and timsort is quite good
def solve(ids: list[int], *, part: int=0, debug: bool=False) -> tuple[int, int] | int:
    ''' int-processed input -> (part1, part2) '''
    ''' or, if part is 1 or 2, only that part '''
    ''' part should be an enum but i am lazy  '''
    counts = dict()
    for i in ids:
        counts[i] = counts[i]+1 if i in counts else 1
    sort = sorted(counts, key=counts.get)
    min3, max3 = sort[:3], sort[-3:]
    if debug:
        print(f"{max3=}, counts {[counts[m] for m in max3]}")
        print(f"{min3=}, counts {[counts[m] for m in min3]}")
    if part:
        return prod((max3, min3)[part-1])
    return prod(max3), prod(min3)

def main(argv: list[str] | None=None):
    ap = argparse.ArgumentParser()
    ap.add_argument('filename')
    ap.add_argument("-1", "--part1", action='store_true', help='part 1 only')
    ap.add_argument("-2", "--part2", action='store_true', help='part 2 only')
    ap.add_argument("-d", "--debug", action='store_true', help='debug output')
    args = ap.parse_args()

    f = sys.stdin if args.filename == '-' else open(args.filename, 'r')
    try:
        ids = [int(l) for l in f.readlines()]
    except:
        print('malformed input', file=sys.stderr)
        sys.exit(1)

    part = (1 + args.part2) if (args.part1 ^ args.part2) else 0
    result = solve(ids, part=part, debug=args.debug)
    print(result)

if __name__ == "__main__":
    main()
