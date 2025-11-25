import React, { useState, useEffect, useRef } from 'react';
import ReactPlayer from 'react-player';
import { useSelector } from 'react-redux';

const LiveClassPlayer = () => {
    const [audioOnly, setAudioOnly] = useState(false);
    const [playing, setPlaying] = useState(false);
    const playerRef = useRef(null);
    const { user } = useSelector((state) => state.auth);

    const toggleAudioOnly = () => {
        setAudioOnly(!audioOnly);

        // Attempt to force low quality when switching to audio only
        if (!audioOnly && playerRef.current) {
            const internalPlayer = playerRef.current.getInternalPlayer();
            if (internalPlayer && internalPlayer.setPlaybackQuality) {
                internalPlayer.setPlaybackQuality('small');
            }
        }
    };

    useEffect(() => {
        let interval;
        if (playing) {
            interval = setInterval(() => {
                // Heartbeat logic
                // In a real implementation, this would be an API call
                // fetch('/api/attendance/heartbeat', { method: 'POST' });
                console.log('Sending attendance heartbeat...');
            }, 60000);
        }
        return () => clearInterval(interval);
    }, [playing]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
            <div className="w-full max-w-4xl relative">
                {/* Video Container */}
                <div
                    className={`relative overflow-hidden rounded-xl shadow-2xl transition-all duration-500 bg-black ${audioOnly ? 'h-[1px] opacity-0 pointer-events-none' : 'aspect-video'
                        }`}
                >
                    <ReactPlayer
                        ref={playerRef}
                        url='https://www.youtube.com/watch?v=dQw4w9WgXcQ' // Placeholder URL
                        width="100%"
                        height="100%"
                        playing={playing}
                        controls
                        onPlay={() => setPlaying(true)}
                        onPause={() => setPlaying(false)}
                        config={{
                            youtube: {
                                playerVars: {
                                    modestbranding: 1,
                                    rel: 0,
                                }
                            }
                        }}
                    />
                </div>

                {/* Audio Only Placeholder */}
                {audioOnly && (
                    <div className="flex items-center justify-center aspect-video w-full bg-gray-800 rounded-xl border border-gray-700 animate-pulse">
                        <div className="text-center">
                            <div className="text-6xl mb-4">🎧</div>
                            <h3 className="text-2xl font-semibold text-blue-400">Audio Only Mode</h3>
                            <p className="text-gray-400 mt-2">Data Saver Active • 240p Stream</p>
                            <div className="mt-4 flex justify-center space-x-2">
                                <span className="block w-1 h-4 bg-blue-500 animate-bounce" style={{ animationDelay: '0s' }}></span>
                                <span className="block w-1 h-6 bg-blue-500 animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                                <span className="block w-1 h-3 bg-blue-500 animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                <span className="block w-1 h-5 bg-blue-500 animate-bounce" style={{ animationDelay: '0.3s' }}></span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Controls Bar */}
                <div className="mt-6 flex flex-col sm:flex-row justify-between items-center bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
                    <div className="mb-4 sm:mb-0">
                        <h2 className="text-xl font-bold text-white">Live Class Session</h2>
                        <p className="text-sm text-gray-400">Advanced Mathematics - Calculus</p>
                    </div>

                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 text-sm text-green-400">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            <span>Live Attendance Active</span>
                        </div>

                        <button
                            onClick={toggleAudioOnly}
                            className={`px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 active:scale-95 ${audioOnly
                                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30'
                                : 'bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600'
                                }`}
                        >
                            {audioOnly ? 'Switch to Video' : 'Enable Data Saver'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LiveClassPlayer;
