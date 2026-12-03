/**
 * Il ne reste plus que six types d’objets que les Elfes doivent trouver
 * et charger dans le train avant qu’il ne puisse partir.
 * Toutes les caisses, tous les réservoirs, toutes les boîtes et
 * tous les bacs sont étiquetés avec le numéro d’identification du type d’objet
 * qu’ils contiennent ;
 * les Elfes ont même trouvé une liste des numéros d’identification de chaque conteneur
 * (votre donnée d’entrée pour l’énigme) que vous pouvez consulter. 
 * Malheureusement, bien qu’il y ait manifestement eu autrefois un système rigoureux 
 * de gestion des stocks, ces registres semblent avoir été perdus, 
 * et personne ne se souvient donc de ce que signifie réellement chaque numéro d’identification.
 * Vous vous approchez d’un groupe d’elfes à la recherche de ces engins,
 * gadgets et appareils. Ils n’ont rien trouvé en fouillant les centaines de caisses,
 * mais l’un des elfes semble se souvenir qu’ils possédaient autrefois beaucoup d’appareils,
 * de gadgets et d’engins. 
 * Il existe peut-être un moyen plus rapide de trouver ce qu’ils cherchent : 
 * identifier les trois identifiants les plus courants de la liste. Par exemple :
* 57
* 57
* 55
* 57
* 76
* 78
* 57
* 45
* 43
* 78
* 43
* 76
* 43
* 78
* 57
* 45
* 57
* 76
* 43
* 43
* 76
* Dans cette liste, les trois identifiants les plus fréquents sont 76, 57 et 43.
* Il s’agit sans aucun doute des identifiants des gadgets, des engins et des appareils ! 
* (En multipliant ces identifiants entre eux, on obtient 186 276.)
* Analysez votre liste d’identifiants. Quel résultat obtenez-vous en multipliant entre eux les trois identifiants qui apparaissent le plus souvent ?
 */

import { star_1, trial_1 } from "../../data";

function compareNumbers(a: number, b: number): number {
    return a - b;
}

function parseData(raw: string): number[] {
    return raw.split('\n').map((stringNumber: string) => parseInt(stringNumber))
}

let numberTable: number[] = parseData(star_1);
let result: { item: number, count: number }[] = [];


numberTable.sort((a: number, b: number) => compareNumbers(a, b))

numberTable.forEach((nb: number) => {
    const itemCount: number = numberTable.filter((n: number) => n === nb).length;
    if (itemCount > 0) result.push({ item: nb, count: itemCount })
    numberTable = numberTable.filter((n: number) => n !== nb);
})

result.sort((a: { item: number, count: number }, b: { item: number, count: number }) => compareNumbers(a.count, b.count))



const finalResult: number = result.splice(0, 3)
    .map((n: { item: number, count: number }) => n.item)
    .sort((a: number, b: number) => compareNumbers(a, b))
    .reverse()
    .reduce((acc: number, val: number) => acc * val, 1)
console.log(finalResult);

/**--- Part Two ---
That worked perfectly! The Elves quickly locate all the contraptions, apparatuses, and gizmos they need.

While they're loaded onto the train, you go to help the Elves looking for the remaining three types of things they need: thingamabobs, thingamajigs, and screws. One of the Elves vaguely recalls her grandfather complaining about how he had to walk all the way across the shed every time he needed a thingamajig, thingamabob, or a screw, since there were always so few containers of each.

This time, you'll need to identify the three least common IDs in the list. In the example list above, the three least common IDs are 45, 78, and 55; these multiply together to produce 193050.

Analyze your list of IDs again. What do you get if you multiply together the three IDs which appear least often? */