import { star_2 } from "../data";

type Color = 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'violet';
type ShortColor = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';

const enum colors {
    red = 'r',
    orange = 'o',
    yellow = 'y',
    green = 'g',
    blue = 'b',
    violet = 'v'
}

const WAYPOINT_TYPE: Record<ShortColor, Color> = {
    r: 'red',
    o: 'orange',
    y: 'yellow',
    g: 'green',
    b: 'blue',
    v: 'violet',
}

class Field {
    private index: number = 0;
    constructor(public completeField: string) {
        if (!isShortColor(this.elementAt(this.index))) throw new Error(` Le premier element du champ (${completeField[this.index]}) n'est pas une ShortColor !`)
    }

    updateIndex(count: number): void {
        if (this.index >= this.completeField.length - 1) throw new Error(`impossible d'update l'index du field, car il depasse la taille de celui-ci.`)
        this.index += count;
    }

    private elementAt(index: number): string | undefined {
        return this.completeField[index]
    }

    private get field(): string {
        return this.completeField.slice(this.index, this.completeField.length - 1);
    }

    /** prend une ShortColor et retourne le nombre de Step pour y arrivé depuis l'index actuel */
    public findNextElement(element: ShortColor): number {
        const fieldResided: string = this.field.slice(1, this.field.length)
        const index: number = fieldResided.split('').findIndex((fieldEl: string) => fieldEl === element) + 1;
        if (index === -1) throw new Error(`l'element : ${element} n'a pas pu etre trouvé dans le field (${fieldResided}).`);
        console.log('index : ', index)
        return index;
    }

    public get currentIndex(): number {
        return this.index;
    }
}

let programIndex: number = 0;


function count(fieldRaw: string, program: string, expected?: number): void {
    let steps: number = 0;
    const field: Field = new Field(fieldRaw);

    function update(addSteps: number): void {
        console.log(steps, addSteps)
        steps += addSteps;
        programIndex += 1;
    }

    for (let programIndex = 0; programIndex < program.length; programIndex++) {
        const element: string | undefined = program[programIndex];
        if (element !== undefined && isShortColor(element)) {
            const stepsBetweenCurrentPositionToElement: number = field.findNextElement(element as ShortColor);
            field.updateIndex(stepsBetweenCurrentPositionToElement)
            update(stepsBetweenCurrentPositionToElement);
        }
    }
    console.log(`----
program : ${program}
result  : ${steps}  
${expected ? (expected === steps ? '✅ Sucess !' : '❌ Error : ' + steps + ' steps, ' + expected + ' expected.') : ''}
`)
}

function isShortColor(element: any): boolean {
    if (typeof (element) !== "string") return false;
    const colorsList: ShortColor[] = Object.keys(WAYPOINT_TYPE) as ShortColor[];
    return colorsList.includes(element as ShortColor)
}



//run
count(`roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv`, `obbvb`, 16);
count(`roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv`, `roygbv`, 11);
count(`roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv`, `vbgyor`, 30);
count(`roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv`, `vvvvvv`, 35);
count(`roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv`, star_2, 3577);


