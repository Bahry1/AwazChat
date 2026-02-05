const LoaderPage = () => {
    return `
    <div class="awaz-loader-root">
        <div class="awaz-core"></div>

        <div class="awaz-orbit awaz-orbit-inner">
            <div class="awaz-node awaz-node-a"></div>
            <div class="awaz-node awaz-node-b"></div>
        </div>

        <div class="awaz-orbit awaz-orbit-outer">
            <div class="awaz-node awaz-node-c"></div>
            <div class="awaz-node awaz-node-d"></div>
        </div>

        <div class="awaz-wave"></div>
    </div>

    <style>
        .awaz-loader-root {
            background:#000;
            color:#fff;
            width:100vw;
            height:100vh;
            display:flex;
            justify-content:center;
            align-items:center;
            position:relative;
            overflow:hidden;
        }

        .awaz-core {
            width:80px;
            height:80px;
            border-radius:50%;
            background:radial-gradient(circle at 30% 30%, #ffe9a3, #ffb300, #ff6b00);
            box-shadow:
                0 0 25px #ffb300aa,
                0 0 60px #ff6b00aa;
            animation:awaz-core-pulse 1.6s infinite ease-in-out;
            position:relative;
            z-index:5;
        }

        .awaz-orbit {
            position:absolute;
            border-radius:50%;
            border:1px solid rgba(255,255,255,0.08);
            transform-style:preserve-3d;
        }

        .awaz-orbit-inner {
            width:150px;
            height:150px;
            animation:awaz-orbit-spin-inner 4s linear infinite;
            transform:rotateX(18deg) rotateZ(-10deg);
        }

        .awaz-orbit-outer {
            width:210px;
            height:210px;
            animation:awaz-orbit-spin-outer 7s linear infinite;
            transform:rotateX(26deg) rotateZ(18deg);
        }

        .awaz-node {
            position:absolute;
            width:14px;
            height:14px;
            border-radius:50%;
            background:radial-gradient(circle at 30% 30%, #ffffff, #ffd27f);
            box-shadow:
                0 0 10px #ffd27faa,
                0 0 20px #ffb30088;
        }

        .awaz-node-a {
            top:-7px;
            left:50%;
            transform:translateX(-50%);
            animation:awaz-node-pulse-a 1.4s infinite ease-in-out;
        }

        .awaz-node-b {
            bottom:-7px;
            left:50%;
            transform:translateX(-50%);
            animation:awaz-node-pulse-b 1.9s infinite ease-in-out;
        }

        .awaz-node-c {
            left:-7px;
            top:50%;
            transform:translateY(-50%);
            animation:awaz-node-pulse-c 2.1s infinite ease-in-out;
        }

        .awaz-node-d {
            right:-7px;
            top:50%;
            transform:translateY(-50%);
            animation:awaz-node-pulse-d 1.7s infinite ease-in-out;
        }

        .awaz-wave {
            position:absolute;
            width:80px;
            height:80px;
            border-radius:50%;
            border:1px solid rgba(255, 200, 120, 0.0);
            animation:awaz-wave-pulse 1.8s infinite ease-out;
            pointer-events:none;
        }

        @keyframes awaz-core-pulse {
            0% {
                transform:scale(1);
                box-shadow:
                    0 0 20px #ffb300aa,
                    0 0 40px #ff6b0088;
            }
            50% {
                transform:scale(1.12);
                box-shadow:
                    0 0 30px #ffb300ff,
                    0 0 70px #ff6b00cc;
            }
            100% {
                transform:scale(1);
                box-shadow:
                    0 0 20px #ffb300aa,
                    0 0 40px #ff6b0088;
            }
        }

        @keyframes awaz-orbit-spin-inner {
            0%   { transform:rotateX(18deg) rotateZ(-10deg) rotate(0deg); }
            100% { transform:rotateX(18deg) rotateZ(-10deg) rotate(360deg); }
        }

        @keyframes awaz-orbit-spin-outer {
            0%   { transform:rotateX(26deg) rotateZ(18deg) rotate(0deg); }
            100% { transform:rotateX(26deg) rotateZ(18deg) rotate(360deg); }
        }

        @keyframes awaz-node-pulse-a {
            0%   { transform:translateX(-50%) scale(1);   opacity:0.9; }
            50%  { transform:translateX(-50%) scale(1.25); opacity:1;   }
            100% { transform:translateX(-50%) scale(1);   opacity:0.9; }
        }

        @keyframes awaz-node-pulse-b {
            0%   { transform:translateX(-50%) scale(1);   opacity:0.8; }
            50%  { transform:translateX(-50%) scale(1.18); opacity:1;   }
            100% { transform:translateX(-50%) scale(1);   opacity:0.8; }
        }

        @keyframes awaz-node-pulse-c {
            0%   { transform:translateY(-50%) scale(1);   opacity:0.85; }
            50%  { transform:translateY(-50%) scale(1.22); opacity:1;    }
            100% { transform:translateY(-50%) scale(1);   opacity:0.85; }
        }

        @keyframes awaz-node-pulse-d {
            0%   { transform:translateY(-50%) scale(1);   opacity:0.9; }
            50%  { transform:translateY(-50%) scale(1.15); opacity:1;   }
            100% { transform:translateY(-50%) scale(1);   opacity:0.9; }
        }

        @keyframes awaz-wave-pulse {
            0% {
                transform:scale(1);
                opacity:0.45;
                border-color:rgba(255, 210, 140, 0.7);
            }
            70% {
                transform:scale(2.4);
                opacity:0;
                border-color:rgba(255, 210, 140, 0.0);
            }
            100% {
                transform:scale(2.4);
                opacity:0;
                border-color:rgba(255, 210, 140, 0.0);
            }
        }
    </style>
    `;
};

export default LoaderPage;
