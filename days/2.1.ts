import { star_2 } from "../data";

type Color = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';
const field: Color[] = ['r', 'o', 'y', 'g', 'b', 'v'];

function resolve(field: Color[], prorgam: string): number {
    let fieldIndex: number = 0;
    let steps: number = 0;
    for (let programIndex = 0; programIndex < prorgam.length; programIndex++) {
        const colorProgramIndex: number = field.findIndex((col: Color) => col === prorgam[programIndex])
        steps += getDistanceBetweenColors(fieldIndex, colorProgramIndex, field);
        fieldIndex = colorProgramIndex;
    }
    return steps
}

function rearrange(field: Color[], program: string): string {
    let input: string = program;
    let output: string = '';

    for (let inputIndex = 0; inputIndex < input.length; inputIndex++) {
        const inputColor: Color | undefined = isColor(input[inputIndex]) ? input[inputIndex] as Color : undefined;
        if (inputColor === undefined) throw new Error(`${inputColor} n'est pas une couleur.`)
        const inputColorIndex: number = getColorIndex(field, inputColor);
        const nextChar: string | undefined = input.split('').find((char: string) => {
            if (!isColor(char)) return undefined
            return getColorIndex(field, char as Color) <= inputColorIndex
        })
        if (nextChar) {
            const nextCharIndex: number = input.indexOf(nextChar)
            input = removeCharacter(input, 0)
            output += inputColor;
            input = removeCharacter(input, nextCharIndex)
            input = nextChar + input;
            console.log('input :', input)
            console.log('output :', output)
        }
    }
    return output
}

function removeCharacter(string: string, index: number): string {
    return string.slice(0, index) + string.slice(index + 1);
}

function getColorIndex(field: Color[], color: Color): number {
    return field.findIndex((col: Color) => col === color)
}

function getDistanceBetweenColors(fieldIndex: number, colorProgramIndex: number, field: Color[]): number {
    // return colorProgramIndex <= fieldIndex ? (colorProgramIndex + field.length) - fieldIndex : colorProgramIndex - fieldIndex;
    return colorProgramIndex + (colorProgramIndex <= fieldIndex ? field.length : 0) - fieldIndex;
}

function isColor(element: any): boolean {
    if (typeof (element) !== "string") return false;
    return field.includes(element as Color)
}

function logResult(result: number, goal: number): void {
    console.log(result === goal ? '✅ Sucess !' : '❌ Error : ' + result + ' steps, ' + goal + ' expected.')
}



// logResult(resolve(field, star_2), 3577);
logResult(resolve(field, rearrange(field, 'rybryb')), 32);