import { useState } from 'react';
import Dice from './components/Dice';
import { DiceIcon, SettingsIcon } from './assets/SVG/icons';
import SettingsPage from './components/Settings';
import { diceWeights as baseWeights } from './diceWeights';
import { playSound, sayNumber } from './utils';

function App() {
    const [dice1, setDice1] = useState(1);
    const [dice2, setDice2] = useState(2);
    const [rollId, setRollId] = useState(0);
    const [rolling, setRolling] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [finalWeights, setFinalWeights] = useState(baseWeights);

    // function testDistribution() {
    //     const results = {};

    //     for (let i = 2; i <= 12; i++) {
    //         results[i] = 0;
    //     }

    //     for (let i = 0; i < 100; i++) {
    //         const [d1, d2] = getWeightedDice();
    //         const sum = d1 + d2;
    //         results[sum]++;
    //     }

    //     console.log('Rezultati nakon 1000 rollova:');
    //     console.table(results);
    // }

    function buildCheatWeights(cheatNumbers) {
        const weights = JSON.parse(JSON.stringify(baseWeights));

        const maxWeight = Math.max(...Object.values(weights).map((w) => w.weight));
        let removedTotal = 0;

        // 1️⃣ smanji cheat brojeve
        cheatNumbers.forEach((num) => {
            if (!weights[num]) return;

            const original = weights[num].weight;

            const frequencyFactor = original / maxWeight;
            const reduction = 0.25 + frequencyFactor * 0.65;

            const newWeight = Math.max(1, Math.round(original * (1 - reduction)));

            removedTotal += original - newWeight;
            weights[num].weight = newWeight;
        });

        // 2️⃣ brojevi koji nisu cheat
        const otherNums = Object.keys(weights)
            .map(Number)
            .filter((n) => !cheatNumbers.includes(n));

        // 3️⃣ inverse weight suma (za rijetkost)
        let inverseSum = 0;
        otherNums.forEach((n) => {
            inverseSum += 1 / weights[n].weight;
        });

        // 4️⃣ raspodjela removed weighta (rijetki dobiju više)
        otherNums.forEach((n) => {
            const rarityFactor = 1 / weights[n].weight / inverseSum;
            const add = Math.round(removedTotal * rarityFactor);
            weights[n].weight += add;
        });

        return weights;
    }

    function getWeightedDice() {
        const allCombinations = [];

        Object.keys(finalWeights).forEach((numStr) => {
            const num = Number(numStr);
            const { combinations, weight } = finalWeights[num];

            for (let i = 0; i < weight; i++) {
                allCombinations.push(...combinations);
            }
        });

        // console.log(allCombinations.length);

        const choice = allCombinations[Math.floor(Math.random() * allCombinations.length)];
        return choice;
    }

    function spinDice() {
        if (rolling) return;

        setRolling(true);

        let [d1, d2] = getWeightedDice(); // cheat engine

        setDice1(d1);
        setDice2(d2);
        setRollId((prev) => prev + 1);
        setTimeout(() => {
            setRolling(false);
            if (d1 + d2 === 7) {
                playSound(7);
            } else {
                sayNumber(d1 + d2);
            }
        }, 10 * 80);
    }

    function handleSettingsClick() {
        setShowSettings(true);
    }

    return (
        <>
            {/* <button onClick={testDistribution} className="rounded bg-red-500 p-3 text-white">
                TEST DISTRIBUTION
            </button> */}
            {!showSettings ? (
                <div className="flex h-screen flex-col bg-cyan-700">
                    <div
                        className={`flex w-full flex-2 items-center justify-center ${rolling ? 'pointer-events-none opacity-50' : ''}`}
                        onClick={spinDice}
                    ></div>

                    <div className="flex w-full justify-center gap-5 py-10">
                        <Dice value={dice1} rollId={rollId} />
                        <Dice value={dice2} rollId={rollId} />
                    </div>

                    <div
                        className={`flex w-full flex-2 items-center justify-center ${rolling ? 'pointer-events-none opacity-50' : ''}`}
                        onClick={spinDice}
                    ></div>
                    <div className="p-4">
                        <div
                            className={`flex h-[120px] w-full flex-1 items-center justify-center rounded bg-cyan-100 shadow-2xl`}
                        >
                            <button className="flex h-full w-full items-center justify-center" onClick={spinDice}>
                                <DiceIcon />
                            </button>
                            <button
                                className="flex h-full w-full items-center justify-center"
                                onClick={handleSettingsClick}
                            >
                                <SettingsIcon />
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <SettingsPage
                    onBack={() => setShowSettings(false)}
                    onSave={(numbers) => {
                        const newWeights = buildCheatWeights(numbers);
                        setFinalWeights(newWeights);
                        setShowSettings(false); // zatvori settings
                    }}
                />
            )}
        </>
    );
}

export default App;
