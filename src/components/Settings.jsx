import React, { useState } from 'react';

export default function SettingsPage({ onBack, onSave }) {
    const [rigDiceView, setRigDiceView] = useState(false);
    const [selectedNumbers, setSelectedNumbers] = useState([]);
    const [open, setOpen] = useState(false);
    const [clickCount, setClickCount] = useState(0);
    const [lastClickTime, setLastClickTime] = useState(0);

    const numbers = Array.from({ length: 11 }, (_, i) => i + 2);

    const toggleNumber = (num) => {
        setSelectedNumbers((prev) => (prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]));
    };

    const handleSecretClick = (e) => {
        if (e.target.closest('.rig-toggle')) return;
        const now = Date.now();

        if (now - lastClickTime > 1500) {
            setClickCount(1);
            setLastClickTime(now);
            return;
        }

        const newCount = clickCount + 1;

        if (newCount >= 6) {
            setRigDiceView((v) => !v);
            setClickCount(0);
            setLastClickTime(0);
        } else {
            setClickCount(newCount);
            setLastClickTime(now);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex flex-col bg-white">
            {/* Header */}
            <div className="flex items-center gap-4 bg-gray-100 p-4 shadow-md">
                <button onClick={onBack} className="rounded bg-cyan-700 px-4 py-2 text-white shadow">
                    Back
                </button>
            </div>

            {/* Content */}
            {rigDiceView && (
                <>
                    {/* Click Header */}
                    <div className="flex justify-center">
                        <div
                            onClick={() => setOpen(!open)}
                            className="rig-toggle mx-4 flex w-full max-w-2xl cursor-pointer items-center justify-between rounded-lg border bg-cyan-100 p-3 font-semibold"
                        >
                            Jebi Omera
                            <span className="text-sm">{open ? '▲' : '▼'}</span>
                        </div>
                    </div>

                    {/* Expandable */}
                    <div
                        className={`overflow-hidden transition-all duration-300 ${open ? 'mt-4 max-h-96' : 'max-h-0'} `}
                    >
                        <div className="flex justify-center">
                            <div className="mx-4 w-full max-w-2xl">
                                {/* Grid */}
                                <div className="grid grid-cols-6 gap-3">
                                    {numbers.map((num) => {
                                        const selected = selectedNumbers.includes(num);
                                        return (
                                            <div
                                                key={num}
                                                onClick={() => toggleNumber(num)}
                                                className={`flex h-14 cursor-pointer items-center justify-center rounded-lg border text-lg font-bold transition-all duration-200 select-none ${
                                                    selected
                                                        ? 'scale-105 bg-cyan-600 text-white shadow-lg'
                                                        : 'bg-white hover:bg-gray-100'
                                                } `}
                                            >
                                                {num}
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Save Button */}
                                <button
                                    className="mt-6 w-full rounded-xl bg-cyan-600 px-6 py-3 font-semibold text-white shadow-md transition-all duration-200 hover:bg-cyan-700 active:scale-95"
                                    onClick={() => onSave(selectedNumbers)}
                                >
                                    Save
                                </button>
                            </div>
                        </div>
                    </div>
                </>
            )}

            <div className="flex-1 overflow-auto p-6" onClick={handleSecretClick}>
                <p>Cucemo se jos za ovo..</p>
            </div>
        </div>
    );
}
