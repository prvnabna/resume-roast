import React from "react";

// Keyframe CSS injected dynamically
const animationStyles = `
@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
}
@keyframes laser {
  0% { top: 15%; opacity: 0.2; }
  50% { top: 80%; opacity: 0.9; }
  100% { top: 15%; opacity: 0.2; }
}
@keyframes pulseGlow {
  0% { transform: scale(1); opacity: 0.4; }
  50% { transform: scale(1.05); opacity: 0.7; }
  100% { transform: scale(1); opacity: 0.4; }
}
@keyframes gaze {
  0% { transform: translateX(-5px); }
  50% { transform: translateX(5px); }
  100% { transform: translateX(-5px); }
}
@keyframes flameRise {
  0% { transform: scaleY(0.9) scaleX(0.95); }
  50% { transform: scaleY(1.1) scaleX(1.05); }
  100% { transform: scaleY(0.9) scaleX(0.95); }
}
`;

export function IllustrationStyles() {
  return <style dangerouslySetInnerHTML={{ __html: animationStyles }} />;
}

// 1. Splash & Landing Friendly Ghost Holding a Resume
export function GhostFriendly({ size = 200 }: { size?: number }) {
  return (
    <div style={{ display: "inline-flex", animation: "float 4s ease-in-out infinite" }}>
      <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Soft background aura shadow */}
        <circle cx="100" cy="150" r="40" fill="#E8DFFF" opacity="0.6" style={{ filter: "blur(12px)" }} />
        
        {/* Ghost Body (Finch/Duolingo style: flat, round, friendly) */}
        <path
          d="M50 110C50 70 72.3858 40 100 40C127.614 40 150 70 150 110V150C150 155.523 145.523 160 140 160C134.477 160 130 155.523 130 150C130 155.523 125.523 160 120 160C114.477 160 110 155.523 110 150C110 155.523 105.523 160 100 160C94.4772 160 90 155.523 90 150C90 155.523 85.5228 160 80 160C74.4772 160 70 155.523 70 150C70 155.523 65.5228 160 60 160C54.4772 160 50 155.523 50 150V110Z"
          fill="#F3EEFF"
          stroke="#C4B5FD"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Eyes (Cute, big circles) */}
        <circle cx="85" cy="95" r="9" fill="#1F2937" />
        <circle cx="115" cy="95" r="9" fill="#1F2937" />
        
        {/* Eye sparkles */}
        <circle cx="82" cy="92" r="3" fill="white" />
        <circle cx="112" cy="92" r="3" fill="white" />

        {/* Cute blush cheeks */}
        <ellipse cx="73" cy="106" rx="8" ry="5" fill="#EF4444" opacity="0.3" />
        <ellipse cx="127" cy="106" rx="8" ry="5" fill="#EF4444" opacity="0.3" />

        {/* Little smiling mouth */}
        <path d="M95 106C95 108.761 97.2386 111 100 111C102.761 111 105 108.761 105 106" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" />

        {/* Hands */}
        {/* Left hand waving */}
        <path d="M42 118C36 114 30 120 36 126" stroke="#C4B5FD" strokeWidth="6" strokeLinecap="round" />
        
        {/* Right hand holding paper */}
        <rect x="135" y="112" width="30" height="42" rx="4" fill="white" stroke="#8B5CF6" strokeWidth="4" />
        <line x1="142" y1="122" x2="158" y2="122" stroke="#C4B5FD" strokeWidth="3" strokeLinecap="round" />
        <line x1="142" y1="130" x2="158" y2="130" stroke="#C4B5FD" strokeWidth="3" strokeLinecap="round" />
        <line x1="142" y1="138" x2="150" y2="138" stroke="#C4B5FD" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

// 2. Upload Experience Scanner Illustration
export function ScannerAnim({ size = 180 }: { size?: number }) {
  return (
    <div style={{ display: "inline-flex", position: "relative", width: size, height: size }}>
      <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Scanner Base bracket */}
        <rect x="40" y="140" width="120" height="24" rx="8" fill="#F3EEFF" stroke="#8B5CF6" strokeWidth="6" />
        
        {/* Resume paper entering slot */}
        <g style={{ animation: "float 3s ease-in-out infinite" }}>
          <rect x="60" y="30" width="80" height="110" rx="6" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="5" />
          <line x1="75" y1="55" x2="125" y2="55" stroke="#F3EEFF" strokeWidth="5" strokeLinecap="round" />
          <line x1="75" y1="70" x2="125" y2="70" stroke="#8B5CF6" strokeWidth="5" strokeLinecap="round" />
          <line x1="75" y1="85" x2="110" y2="85" stroke="#C4B5FD" strokeWidth="5" strokeLinecap="round" />
          <line x1="75" y1="100" x2="120" y2="100" stroke="#F3EEFF" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* Laser line moving across paper */}
        <line
          x1="50"
          y1="85"
          x2="150"
          y2="85"
          stroke="#7C3AED"
          strokeWidth="6"
          strokeLinecap="round"
          style={{
            position: "absolute",
            animation: "laser 2.5s ease-in-out infinite",
            filter: "drop-shadow(0 0 5px #8B5CF6)"
          }}
        />
      </svg>
    </div>
  );
}

// 3. Recruiter Review Illustration
export function RecruiterScan({ size = 180 }: { size?: number }) {
  return (
    <div style={{ display: "inline-flex", animation: "float 5s ease-in-out infinite" }}>
      <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Recruiter Head (cute flat design) */}
        <circle cx="100" cy="85" r="45" fill="#F3EEFF" stroke="#8B5CF6" strokeWidth="5" />
        
        {/* Recruiter Shoulders */}
        <path d="M45 160C45 130 65 125 100 125C135 125 155 130 155 160" stroke="#8B5CF6" strokeWidth="5" strokeLinecap="round" />

        {/* Big cute Round Glasses */}
        <circle cx="82" cy="85" r="16" stroke="#7C3AED" strokeWidth="5" fill="none" />
        <circle cx="118" cy="85" r="16" stroke="#7C3AED" strokeWidth="5" fill="none" />
        <line x1="98" y1="85" x2="102" y2="85" stroke="#7C3AED" strokeWidth="5" />

        {/* Dynamic Gaze Rays */}
        <line
          x1="82"
          y1="102"
          x2="60"
          y2="150"
          stroke="#7C3AED"
          strokeWidth="3"
          strokeDasharray="4 4"
          style={{ animation: "gaze 3s infinite ease-in-out" }}
        />
        <line
          x1="118"
          y1="102"
          x2="140"
          y2="150"
          stroke="#7C3AED"
          strokeWidth="3"
          strokeDasharray="4 4"
          style={{ animation: "gaze 3s infinite ease-in-out" }}
        />

        {/* Eyes scanning */}
        <circle cx="82" cy="85" r="4" fill="#1F2937" />
        <circle cx="118" cy="85" r="4" fill="#1F2937" />

        {/* Smile */}
        <path d="M96 102C96 105 104 105 104 102" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

// 4. Resume Roast Illustration (Cute ghost holding a purple flame)
export function GhostRoaster({ size = 180 }: { size?: number }) {
  return (
    <div style={{ display: "inline-flex", animation: "float 3.5s ease-in-out infinite" }}>
      <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Soft fire glow in background */}
        <circle cx="100" cy="100" r="50" fill="#F3EEFF" opacity="0.7" style={{ filter: "blur(15px)", animation: "pulseGlow 2.5s infinite" }} />

        {/* Winking cute ghost */}
        <path
          d="M50 110C50 70 72.3858 40 100 40C127.614 40 150 70 150 110V150C150 155.523 145.523 160 140 160C134.477 160 130 155.523 130 150C130 155.523 125.523 160 120 160C114.477 160 110 155.523 110 150C110 155.523 105.523 160 100 160C94.4772 160 90 155.523 90 150C90 155.523 85.5228 160 80 160C74.4772 160 70 155.523 70 150C70 155.523 65.5228 160 60 160C54.4772 160 50 155.523 50 150V110Z"
          fill="#F3EEFF"
          stroke="#C4B5FD"
          strokeWidth="6"
        />

        {/* Eyes (Winking left eye, open right eye) */}
        <path d="M78 95Q85 88 92 95" stroke="#1F2937" strokeWidth="5" strokeLinecap="round" fill="none" />
        <circle cx="118" cy="94" r="8" fill="#1F2937" />
        <circle cx="115" cy="91" r="2.5" fill="white" />

        {/* Cute blush cheeks */}
        <ellipse cx="70" cy="106" rx="7" ry="4" fill="#EF4444" opacity="0.35" />
        <ellipse cx="128" cy="106" rx="7" ry="4" fill="#EF4444" opacity="0.35" />

        {/* Open happy mouth */}
        <path d="M94 105C94 110 106 110 106 105" fill="#EF4444" stroke="#1F2937" strokeWidth="3" />

        {/* Cute hand holding a little flame */}
        <g style={{ transformOrigin: "100px 140px", animation: "flameRise 2s infinite ease-in-out" }}>
          {/* Flame outer */}
          <path d="M100 120C115 120 122 135 115 150C108 160 92 160 85 150C78 135 85 120 100 120Z" fill="#8B5CF6" opacity="0.85" />
          {/* Flame core */}
          <path d="M100 130C108 130 112 140 108 150C104 156 96 156 92 150C88 140 92 130 100 130Z" fill="#C4B5FD" />
        </g>
      </svg>
    </div>
  );
}

// 5. Results Screen Success Call Illustration
export function SuccessCall({ size = 180 }: { size?: number }) {
  return (
    <div style={{ display: "inline-flex", animation: "float 4.5s ease-in-out infinite" }}>
      <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Soft green glow */}
        <circle cx="100" cy="100" r="55" fill="#FAFAFF" opacity="0.8" />
        <circle cx="100" cy="100" r="45" fill="#10B981" opacity="0.1" style={{ filter: "blur(10px)", animation: "pulseGlow 2s infinite" }} />

        {/* Modern Smartphone */}
        <rect x="60" y="25" width="80" height="150" rx="16" fill="#1F2937" stroke="#8B5CF6" strokeWidth="5" />
        <rect x="66" y="32" width="68" height="136" rx="11" fill="#FAFAFF" />

        {/* Phone Speaker & Camera dots */}
        <rect x="90" y="28" width="20" height="3" rx="1.5" fill="#E5E7EB" />
        
        {/* Call screen content */}
        <circle cx="100" cy="68" r="22" fill="#F3EEFF" stroke="#C4B5FD" strokeWidth="3" />
        <path d="M88 80C88 72 93 68 100 68C107 68 112 72 112 80" stroke="#8B5CF6" strokeWidth="3" strokeLinecap="round" />
        <circle cx="100" cy="62" r="7" fill="#8B5CF6" />

        <text x="100" y="105" textAnchor="middle" fill="#1F2937" fontSize="11" fontWeight="bold" fontFamily="sans-serif">RECRUITER CALL</text>
        <text x="100" y="120" textAnchor="middle" fill="#10B981" fontSize="9" fontWeight="bold" fontFamily="sans-serif">INCOMING OFFER...</text>

        {/* Answer Button */}
        <circle cx="100" cy="144" r="13" fill="#10B981" />
        {/* Phone Receiver Icon simplified */}
        <path d="M96 142C97 141 103 141 104 142" stroke="white" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}
