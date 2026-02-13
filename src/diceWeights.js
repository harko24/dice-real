// diceWeights.js
export const diceWeights = {
    2: {
        combinations: [[1, 1]],
        weight: 100
    },
    3: {
        combinations: [
            [1, 2],
            [2, 1]
        ],
        weight: 250
    },
    4: {
        combinations: [
            [1, 3],
            [2, 2],
            [3, 1]
        ],
        weight: 270
    },
    5: {
        combinations: [
            [1, 4],
            [2, 3],
            [3, 2],
            [4, 1]
        ],
        weight: 400
    },
    6: {
        combinations: [
            [1, 5],
            [2, 4],
            [3, 3],
            [4, 2],
            [5, 1]
        ],
        weight: 470
    },
    7: {
        combinations: [
            [1, 6],
            [2, 5],
            [3, 4],
            [4, 3],
            [5, 2],
            [6, 1]
        ],
        weight: 570
    },
    8: {
        combinations: [
            [2, 6],
            [3, 5],
            [4, 4],
            [5, 3],
            [6, 2]
        ],
        weight: 470
    },
    9: {
        combinations: [
            [3, 6],
            [4, 5],
            [5, 4],
            [6, 3]
        ],
        weight: 400
    },
    10: {
        combinations: [
            [4, 6],
            [5, 5],
            [6, 4]
        ],
        weight: 270
    },
    11: {
        combinations: [
            [5, 6],
            [6, 5]
        ],
        weight: 250
    },
    12: {
        combinations: [[6, 6]],
        weight: 100
    }
};
