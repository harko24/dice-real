import { useEffect, useState, useRef } from 'react';
import { playSound } from '../utils';

function Dice({ value, rollId }) {
    const [displayValue, setDisplayValue] = useState(value);
    const [rolling, setRolling] = useState(false);
    // const firstRender = useRef(true);
    const prevRollId = useRef(rollId);

    useEffect(() => {
        if (rollId === prevRollId.current) return;

        prevRollId.current = rollId;

        if (rollId === 0) return;

        setRolling(true);
        playSound('dice_roll');

        if (navigator.vibrate) {
            navigator.vibrate(200);
        }

        let rolls = 10;
        const interval = setInterval(() => {
            const random = Math.floor(Math.random() * 6) + 1;
            setDisplayValue(random);
            rolls--;

            if (rolls <= 0) {
                clearInterval(interval);
                setDisplayValue(value);
                setRolling(false);
            }
        }, 80);

        return () => clearInterval(interval);
    }, [rollId]);

    const dot = 'w-4 h-4 bg-white rounded-full';

    const layouts = {
        1: [4],
        2: [0, 8],
        3: [0, 4, 8],
        4: [0, 2, 6, 8],
        5: [0, 2, 4, 6, 8],
        6: [0, 2, 3, 5, 6, 8]
    };

    return (
        <div
            className={`grid h-28 w-28 grid-cols-3 grid-rows-3 rounded-2xl bg-slate-800 p-4 shadow-2xl transition-transform duration-200 ${rolling ? 'scale-110 rotate-12' : ''}`}
        >
            {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="flex items-center justify-center">
                    {layouts[displayValue]?.includes(i) && <div className={dot}></div>}
                </div>
            ))}
        </div>
    );
}

export default Dice;
