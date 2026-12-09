using System.CommandLine;
using System.CommandLine.Parsing;

class Program {
	private static bool TryLength(string line, int length, bool debug) {
		string instruction = "";
		for (int i = 0; i < length; i++) {
			char current = line[i];
			for (int j = i+length; j < line.Length; j += length) {
				if (current == '?') {
					current = line[j];
				} else if (line[j] != '?' && line[j] != current) {
					return false;
				}
			}
			instruction += current;
		}
		if (debug) {
			Console.WriteLine($"{line}: {length} {instruction}");
		}
		return true;
	}

	private static void solve(IEnumerable<string> lines, bool debug) {
		int cost = 0;
		foreach (string line in lines) {
			for (int i = 1; i <= line.Length; i++) {
				if (TryLength(line, i, debug)) {
					cost += i;
					break;
				}
			}
		}
		Console.WriteLine($"{cost}");
	}


	static int Main(string[] args) {
		Option<bool> part1Option = new("--part1", "-1");
		Option<bool> part2Option = new("--part2", "-2");
		Option<bool> debugOption = new("--debug", "-d");
		Argument<string> filenameArgument = new("filename");
		RootCommand rootCommand = new("Solve AOC 2026 Day 4");
        rootCommand.Options.Add(part1Option);
        rootCommand.Options.Add(part2Option);
        rootCommand.Options.Add(debugOption);
        rootCommand.Arguments.Add(filenameArgument);

		ParseResult parseResult = rootCommand.Parse(args);
		if (parseResult.Errors.Count == 0)
        {
			string filename = parseResult.GetValue(filenameArgument)
				?? throw new Exception("what");
			bool part1 = parseResult.GetValue(part1Option);
			bool part2 = parseResult.GetValue(part2Option);
			bool debug = parseResult.GetValue(debugOption);
			IEnumerable<string> lines = File.ReadLines(filename)
				?? throw new Exception("Failed to read file");
			if (part1 || !part2) {
				solve(lines, debug);
			}
			if (part2 || !part1) {
				string line = String.Join("", lines);
				List<string> list = new List<string>() { line };
				solve(list, debug);
			}
            return 0;
        }
		// Handle errors
        foreach (ParseError parseError in parseResult.Errors)
        {
            Console.Error.WriteLine(parseError.Message);
        }
        return 1;
	}
}
