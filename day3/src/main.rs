use std::cmp::min;
use std::fs;
use clap::Parser;

#[derive(Parser)]
struct Cli {
    filename: String,

    #[arg(long, short='1')]
    part1: bool,

    #[arg(long, short='2')]
    part2: bool,

    #[arg(long, short)]
    debug: bool,
}

fn main() {
    let cli = Cli::parse();
    let input = fs::read_to_string(cli.filename)
        .expect("Failed to read file");

    let lines: Vec<&str> = input.trim().split('\n').collect();
    let grid: Vec<Vec<bool>> = lines.iter().map(|line|
        line.chars().map(|chr| chr == '#').collect()
    ).collect();
    let part1 = cli.part1 || !cli.part2;
    let part2 = cli.part2 || !cli.part1;

    let mut part1_squares = 0;
    let mut part2_squares = 0;
    for (i, line) in grid.iter().enumerate() {
        for (j, coord) in line.iter().enumerate() {
            if !*coord {
                continue;
            }

            // k is how much we go down, so it must be < grid.len() - i
            // but we will also go left by that much, so it must be < j+1
            // and if part1 only, we only go down 0
            let k_range = if !part2 { 1 } else { min(grid.len() - i, j+1) };
            for k in 0..k_range {
                // l is how much we go across, so it must be < grid.len() - j
                // but we also go down by l-k, hence the saturating sub
                for l in 1..min(grid.len()-j, grid.len().saturating_sub(i+k)) {
                    if grid[i+k][j+l] && grid[i+l][j-k] && grid[i+k+l][j-k+l] {
                        if cli.debug {
                            println!("{} {} {} {}", i, j, k, l)
                        }
                        part2_squares += 1;
                        if k == 0 {
                            part1_squares += 1;
                        }
                    }
                }
            }
        }
    }

    if part1 {
        println!("{}", part1_squares);
    }
    if part2 {
        println!("{}", part2_squares);
    }
}
