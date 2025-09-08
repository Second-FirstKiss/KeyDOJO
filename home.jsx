import React, { useState, useCallback } from 'react';
import { Music, Volume2, Play, BookOpen } from 'lucide-react';

const PianoKeyboard = () => {
  const [pressedKeys, setPressedKeys] = useState(new Set());
  const [currentScale, setCurrentScale] = useState('C');
  const [showNotes, setShowNotes] = useState(true);

  // 12개 음의 정보 (C부터 B까지)
  const notes = [
    { note: 'C', isBlack: false },
    { note: 'C#', isBlack: true },
    { note: 'D', isBlack: false },
    { note: 'D#', isBlack: true },
    { note: 'E', isBlack: false },
    { note: 'F', isBlack: false },
    { note: 'F#', isBlack: true },
    { note: 'G', isBlack: false },
    { note: 'G#', isBlack: true },
    { note: 'A', isBlack: false },
    { note: 'A#', isBlack: true },
    { note: 'B', isBlack: false }
  ];

  // 3옥타브 건반 생성
  const generateKeys = () => {
    const keys = [];
    for (let octave = 3; octave <= 5; octave++) {
      notes.forEach((note, index) => {
        keys.push({
          id: `${note.note}${octave}`,
          note: note.note,
          octave: octave,
          isBlack: note.isBlack,
          frequency: 440 * Math.pow(2, (octave - 4) + (index - 9) / 12)
        });
      });
    }
    return keys;
  };

  const keys = generateKeys();

  const handleKeyPress = useCallback((keyId) => {
    setPressedKeys(prev => new Set([...prev, keyId]));
    
    // 짧은 시간 후 키 해제
    setTimeout(() => {
      setPressedKeys(prev => {
        const newSet = new Set(prev);
        newSet.delete(keyId);
        return newSet;
      });
    }, 200);
  }, []);

  const scales = {
    'C': ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
    'G': ['G', 'A', 'B', 'C', 'D', 'E', 'F#'],
    'F': ['F', 'G', 'A', 'A#', 'C', 'D', 'E'],
    'Am': ['A', 'B', 'C', 'D', 'E', 'F', 'G']
  };

  const isInCurrentScale = (note) => {
    return scales[currentScale]?.includes(note) || false;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
                <Music className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">Piano Harmony Studio</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors">
                <BookOpen className="w-4 h-4" />
                <span>학습 모드</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-lg text-white transition-colors">
                <Volume2 className="w-4 h-4" />
                <span>사운드</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Control Panel */}
        <div className="bg-black/30 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <label className="text-white font-medium">음계 선택:</label>
              <select 
                value={currentScale} 
                onChange={(e) => setCurrentScale(e.target.value)}
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="C">C Major</option>
                <option value="G">G Major</option>
                <option value="F">F Major</option>
                <option value="Am">A Minor</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-2 text-white">
                <input 
                  type="checkbox" 
                  checked={showNotes} 
                  onChange={(e) => setShowNotes(e.target.checked)}
                  className="rounded"
                />
                <span>음표 표시</span>
              </label>
              <button className="flex items-center space-x-2 px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg text-white transition-colors">
                <Play className="w-4 h-4" />
                <span>재생</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scale Information */}
        <div className="bg-black/30 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white/10">
          <h3 className="text-xl font-semibold text-white mb-4">현재 음계: {currentScale}</h3>
          <div className="flex flex-wrap gap-2">
            {scales[currentScale]?.map((note, index) => (
              <span 
                key={note} 
                className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white text-sm font-medium"
              >
                {index + 1}. {note}
              </span>
            ))}
          </div>
        </div>

        {/* Piano Keyboard */}
        <div className="bg-black/40 backdrop-blur-md rounded-2xl p-8 border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">가상 피아노</h2>
          
          <div className="relative mx-auto" style={{ width: 'fit-content' }}>
            <div className="flex">
              {keys.filter(key => !key.isBlack).map((key) => {
                const isPressed = pressedKeys.has(key.id);
                const isInScale = isInCurrentScale(key.note);
                
                return (
                  <div
                    key={key.id}
                    className={`
                      relative cursor-pointer transition-all duration-100
                      w-12 h-32 border border-gray-300 
                      ${isPressed 
                        ? 'bg-gray-300 transform scale-95' 
                        : isInScale 
                          ? 'bg-gradient-to-b from-white to-purple-100 hover:from-purple-50 hover:to-purple-200'
                          : 'bg-gradient-to-b from-white to-gray-100 hover:from-gray-50 hover:to-gray-200'
                      }
                      flex items-end justify-center pb-4
                    `}
                    onClick={() => handleKeyPress(key.id)}
                  >
                    {showNotes && (
                      <span className={`text-xs font-medium ${isInScale ? 'text-purple-700' : 'text-gray-600'}`}>
                        {key.note}{key.octave}
                      </span>
                    )}
                    {isInScale && (
                      <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-purple-500 rounded-full"></div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Black Keys */}
            <div className="absolute top-0 left-0 flex">
              {keys.filter(key => !key.isBlack).map((whiteKey, whiteIndex) => {
                const blackKey = keys.find(k => 
                  k.isBlack && 
                  k.octave === whiteKey.octave && 
                  notes.findIndex(n => n.note === k.note) === notes.findIndex(n => n.note === whiteKey.note) + 1
                );
                
                if (!blackKey || whiteKey.note === 'E' || whiteKey.note === 'B') {
                  return <div key={whiteIndex} className="w-12"></div>;
                }

                const isPressed = pressedKeys.has(blackKey.id);
                const isInScale = isInCurrentScale(blackKey.note);
                
                return (
                  <div key={whiteIndex} className="w-12 flex justify-end">
                    <div
                      className={`
                        cursor-pointer transition-all duration-100
                        w-8 h-20 border border-gray-800 rounded-b-md
                        ${isPressed 
                          ? 'bg-gray-600 transform scale-95' 
                          : isInScale 
                            ? 'bg-gradient-to-b from-purple-800 to-purple-900 hover:from-purple-700 hover:to-purple-800'
                            : 'bg-gradient-to-b from-gray-800 to-black hover:from-gray-700 hover:to-gray-900'
                        }
                        flex items-end justify-center pb-2 -mr-4 relative z-10
                      `}
                      onClick={() => handleKeyPress(blackKey.id)}
                    >
                      {showNotes && (
                        <span className={`text-xs font-medium ${isInScale ? 'text-purple-200' : 'text-white'}`}>
                          {blackKey.note}
                        </span>
                      )}
                      {isInScale && (
                        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-purple-300 rounded-full"></div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-300 text-sm">
              건반을 클릭하여 연주해보세요 | 현재 음계의 음표는 보라색으로 표시됩니다
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PianoKeyboard;