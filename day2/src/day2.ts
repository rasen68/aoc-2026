#!/usr/bin/env node
import { Command } from 'commander';
import process from 'node:process';
import fs from 'node:fs';

enum Color {
	R = "R", O = "O", Y = "Y", G = "G", B = "B", V = "V"
};
const COLORS: Record<Color, number> = {
	R: 0, O: 1, Y: 2, G: 3, B: 4, V: 5
};
const ORDER: Color[] = [
	Color.R, Color.O, Color.Y, Color.G, Color.B, Color.V
];

interface Options {
	part1?: boolean;
	part2?: boolean;
	debug?: boolean;
}

function toColor(char: string): Color {
	switch (char) {
		case 'r': return Color.R;
		case 'o': return Color.O;
		case 'y': return Color.Y;
		case 'g': return Color.G;
		case 'b': return Color.B;
		case 'v': return Color.V;
		default:
			throw new Error(`${char} is not a color!`);
	}
}

function solve(filename: string, opts: Options) {
	const file = filename != '-' ? filename : 0;
	const input = fs.readFileSync(file).toString().trim();
	const colors: Color[] = [];
	for (const char of input) {
		colors.push(toColor(char));
	}

    if ((!opts.part1 && !opts.part2) || opts.part1) {
		part1(colors, opts.debug);
	}
    if ((!opts.part1 && !opts.part2) || opts.part2) {
		part2(colors, opts.debug);
	}
}

function part1(input: Color[], debug: boolean | undefined) {
	let current = Color.R;
	let distance = 0;
	for (const color of input) {
		let move = COLORS[color] - COLORS[current];
		distance += move > 0 ? move : move + 6;
		if (debug) {
			console.log(`${current} -> ${color} = ${distance}`);
		}
		current = color;
	}
	console.log(distance);
}

function part2(input: Color[], debug: boolean | undefined) {
	let current = Color.R;
	let distance = 0;
	let counts = { R: 0, O: 0, Y: 0, G: 0, B: 0, V: 0 };
	for (const color of input) {
		counts[color] += 1;
	}
	if (debug) {
		console.log(counts);
	}

	for (const _ of input) {
		if (counts[current] > 0) {
			distance += 6;
			counts[current] -= 1;
		} else {
			for (let i = 1; i < 6; i++) {
				const next: number = COLORS[current] - i;
				const color = ORDER[next >= 0 ? next : next + 6];
				if (counts[color] > 0) {
					if (debug) {
						console.log(`out of ${current} at ${distance}`);
						console.log(`next is ${color}, += ${6-i}`);
					}
					distance += 6 - i;
					current = color;
					break;
				}
			}
		}
	}
	console.log(distance);
}

function main() {
	const program = new Command()
		.name('day2')
		.version('1.0.0')
		.option('-1, --part1', 'part 1 only')
		.option('-2, --part2', 'part 2 only')
		.option('-d, --debug', 'debug output')
		.argument('<filename>')
		.action(solve);
	try {
		program.parse(process.argv);
	} catch (error) {
		console.log(error);
		process.exit(1);
	}
}

main()
