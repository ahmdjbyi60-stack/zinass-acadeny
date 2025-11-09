import React, { useState } from 'react';
import PlayIcon from './icons/PlayIcon';
import PauseIcon from './icons/PauseIcon';

interface AudioPlayerProps {
    src: string;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ src }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState(1);
    const [progress, setProgress] = useState(25);

    return (
        <div className="bg-gray-100 p-4 rounded-lg flex items-center space-x-4 w-full">
            <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-brand-primary text-white rounded-full p-3 hover:bg-blue-700 transition-colors"
                aria-label={isPlaying ? 'Pause' : 'Play'}
            >
                {isPlaying ? <PauseIcon className="w-6 h-6"/> : <PlayIcon className="w-6 h-6"/>}
            </button>
            <div className="flex-grow">
                <div className="relative w-full h-2 bg-gray-300 rounded-full">
                    <div 
                        className="absolute top-0 left-0 h-2 bg-brand-primary rounded-full" 
                        style={{ width: `${progress}%` }}
                    ></div>
                    <div 
                        className="absolute top-1/2 -mt-2 w-4 h-4 bg-white border-2 border-brand-primary rounded-full cursor-pointer" 
                        style={{ left: `calc(${progress}% - 8px)` }}
                    ></div>
                </div>
                <div className="flex justify-between text-xs text-brand-gray mt-1">
                    <span>0:45</span>
                    <span>3:00</span>
                </div>
            </div>
            <div className="flex items-center space-x-2">
                <select 
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                    className="bg-white border border-gray-300 rounded-md text-sm p-1 focus:ring-brand-primary focus:border-brand-primary"
                >
                    <option value={0.5}>0.5x</option>
                    <option value={0.75}>0.75x</option>
                    <option value={1}>1x</option>
                    <option value={1.25}>1.25x</option>
                    <option value={1.5}>1.5x</option>
                </select>
                <a href={src} download className="text-brand-gray hover:text-brand-dark p-2" aria-label="Download audio">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                </a>
            </div>
        </div>
    );
}

export default AudioPlayer;
