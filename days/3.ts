import { star_3 } from "../data";

type ForestType = 'tree' | 'empty';
type ASCIIElement = '#' | '.'

const FOREST: Record<ForestType, ASCIIElement> = {
    'tree': '#',
    'empty': '.'
}

const tests: { result: number, input: string }[] = [
    {
        result: 1,
        input: `#...#
.....
.....
.....
#...#
`
    },
    {
        result: 1,
        input: `.#..#
.....
.....
.#..#
.....
`
    },
    {
        result: 1,
        input: `.....
.....
.##..
.##..
.....
`
    },
    {
        result: 1,
        input: `#.###
.##.#
##.##
.#.#.
.##.#
`
    },
    {
        result: 2,
        input: `#..#
.##.
.##.
#..#
`
    },
    {
        result: 2,
        input: `#...#
.....
..#.#
.....
#.#.#
`
    },
    {
        result: 2,
        input: `#...#..
.......
..#...#
.......
#...#..
.......
..#...#
`
    },
    {
        result: 2,
        input: `.##..
.##.#
.....
#.##.
..##.
`
    },
    {
        result: 5,
        input: `#.#.#
.....
#.#.#
.....
#.#.#
`
    },
    {
        result: 30,
        input: `#####
#####
#####
#####
#####
`
    }
]

function count(input: string): number {
    let squareCount: number = 0;
    const rows: string[] = input.split('\n');
    rows.forEach((row: string, rowIndex: number) => {
        const line: string[] = row.split('')
        const treesCount: number = line.filter((element: string) => element === FOREST.tree).length;
        if (line.includes(FOREST.tree) && treesCount >= 2) {
            const index: number = line.indexOf(FOREST.tree);
            line.forEach((element: string, lineIndex: number) => {
                if (element === FOREST.tree) {
                    const slicedLine: string[] = line.slice(lineIndex, line.length);
                    if (slicedLine.length <= 1) return
                    slicedLine.forEach((char: string, slicedLineIndex: number) => {
                        if (slicedLineIndex !== 0 && char === FOREST.tree) {
                            const steps: number = slicedLineIndex;
                            const bottomRow: string | undefined = rows[steps + rowIndex];
                            if (bottomRow === undefined) return;
                            const bottomLeft: string | undefined = bottomRow[lineIndex];
                            const bottomRight: string | undefined = bottomRow[lineIndex + steps];
                            if (bottomLeft === FOREST.tree && bottomRight === FOREST.tree) {
                                squareCount += 1;
                            }
                        }
                    })
                }
            })
        }
    })
    return squareCount;
}

function doTest(test: { result: number, input: string }): void {
    const result = count(test.input);
    if (result === test.result) {
        console.log(`✅ Sucess !`);
    } else {
        console.log(`❌ Error ! Result : ${result}, expected : ${test.result}`);
    }
}

function doAllTest(tests: { result: number, input: string }[]): void {
    for (let i = 0; i < tests.length; i++) {
        const test: { result: number, input: string } | undefined = tests[0];
        if (test === undefined) throw new Error('test is undefined');
        doTest(test);
    }
}

console.log('🎉 :', count(star_3))