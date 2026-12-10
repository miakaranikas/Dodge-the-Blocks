const canvas = document.getElementById("gl-canvas");
        const gl = canvas.getContext("webgl");

        if (!gl) {
            alert("WebGL is not supported.");
        } else {
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.clearColor(0.55, 0.75, 0.95, 1.0);
            gl.enable(gl.DEPTH_TEST);

            const program = initShaders(
                gl, "vertex-shader", "fragment-shader"
            );
            gl.useProgram(program);

            const vertices = [
                vec4(-0.5, -0.5,  0.5, 1),
                vec4(-0.5,  0.5,  0.5, 1),
                vec4( 0.5,  0.5,  0.5, 1),
                vec4( 0.5, -0.5,  0.5, 1),
                vec4(-0.5, -0.5, -0.5, 1),
                vec4(-0.5,  0.5, -0.5, 1),
                vec4( 0.5,  0.5, -0.5, 1),
                vec4( 0.5, -0.5, -0.5, 1)
            ];

            const points = [];

            function quad(a, b, c, d) {
                points.push(
                    vertices[a], vertices[b], vertices[c],
                    vertices[a], vertices[c], vertices[d]
                );
            }

            quad(1, 0, 3, 2);
            quad(2, 3, 7, 6);
            quad(3, 0, 4, 7);
            quad(6, 5, 1, 2);
            quad(4, 5, 6, 7);
            quad(5, 4, 0, 1);

            const buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(
                gl.ARRAY_BUFFER,
                flatten(points),
                gl.STATIC_DRAW
            );

            const vPosition = gl.getAttribLocation(program, "vPosition");
            gl.vertexAttribPointer(vPosition, 4, gl.FLOAT, false, 0, 0);
            gl.enableVertexAttribArray(vPosition);
            
// Texture coordinates for all 6 cube faces
const texCoords = [];

for (let i = 0; i < 6; i++) {
    texCoords.push(
        vec2(0, 1), vec2(0, 0), vec2(1, 0),
        vec2(0, 1), vec2(1, 0), vec2(1, 1)
    );
}

const texBuffer = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, texBuffer);
gl.bufferData(
    gl.ARRAY_BUFFER,
    flatten(texCoords),
    gl.STATIC_DRAW
);

const aTexCoord = gl.getAttribLocation(program, "aTexCoord");
gl.vertexAttribPointer(aTexCoord, 2, gl.FLOAT, false, 0, 0);
gl.enableVertexAttribArray(aTexCoord);


            const modelViewLoc =
                gl.getUniformLocation(program, "modelViewMatrix");
            const projectionLoc =
                gl.getUniformLocation(program, "projectionMatrix");
            const colorLoc = gl.getUniformLocation(program, "uColor");

            
// Lighting uniform locations
const normalLoc = gl.getUniformLocation(program, "uFaceNormal");
const normalMatrixLoc = gl.getUniformLocation(program, "uNormalMatrix");

// Direction each face of cube points
const faceNormals = [
    vec3(0, 0, 1),    // Front
    vec3(1, 0, 0),    // Right
    vec3(0, -1, 0),   // Bottom
    vec3(0, 1, 0),    // Top
    vec3(0, 0, -1),   // Back
    vec3(-1, 0, 0)    // Left
    ];
    
// Create a textbook cover texture
const bookCanvas = document.createElement("canvas");
bookCanvas.width = 256;
bookCanvas.height = 256;

const ctx = bookCanvas.getContext("2d");

// Red cover
ctx.fillStyle = "#bd3753";
ctx.fillRect(0, 0, 256, 256);

// White label
ctx.fillStyle = "#fffaf0";
ctx.fillRect(24, 24, 208, 208);

// Blue border
ctx.strokeStyle = "#2f4d8b";
ctx.lineWidth = 6;
ctx.strokeRect(35, 35, 186, 186);

// Textbook title
ctx.textAlign = "center";
ctx.fillStyle = "#213c79";
ctx.font = "bold 52px Arial";
ctx.fillText("MATH", 128, 121);

ctx.font = "bold 21px Arial";
ctx.fillText("TEXTBOOK", 128, 159);

// Decoration
ctx.fillStyle = "#bd3753";
ctx.fillRect(39, 183, 178, 12);

// Upload the cover texture to WebGL
const bookTexture = gl.createTexture();

gl.activeTexture(gl.TEXTURE0);
gl.bindTexture(gl.TEXTURE_2D, bookTexture);
gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

gl.texImage2D(
    gl.TEXTURE_2D, 0, gl.RGBA,
    gl.RGBA, gl.UNSIGNED_BYTE, bookCanvas
);

gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

const useTextureLoc = gl.getUniformLocation(program, "uUseTexture");
gl.uniform1i(gl.getUniformLocation(program, "uTexture"), 0);

 // Create a school tile floor texture
const floorCanvas = document.createElement("canvas");
floorCanvas.width = 256;
floorCanvas.height = 256;

const floorCtx = floorCanvas.getContext("2d");

// Dark lines between tiles
floorCtx.fillStyle = "#8193a8";
floorCtx.fillRect(0, 0, 256, 256);

// Draw a 4x4 pattern of school floor tiles
for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
        floorCtx.fillStyle =
            (row + col) % 2 === 0 ? "#dce5ed" : "#b8c9d8";

        floorCtx.fillRect(
            col * 64 + 3,
            row * 64 + 3,
            58,
            58
        );
    }
}

// Upload the floor texture to WebGL
const floorTexture = gl.createTexture();

gl.activeTexture(gl.TEXTURE0);
gl.bindTexture(gl.TEXTURE_2D, floorTexture);

gl.texImage2D(
    gl.TEXTURE_2D, 0, gl.RGBA,
    gl.RGBA, gl.UNSIGNED_BYTE, floorCanvas
);

gl.texParameteri(
    gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE
);
gl.texParameteri(
    gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE
);
gl.texParameteri(
    gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR
);
gl.texParameteri(
    gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR
);

 // Create school hallway wall texture
const wallCanvas = document.createElement("canvas");
wallCanvas.width = 256;
wallCanvas.height = 256;

const wallCtx = wallCanvas.getContext("2d");

// Gray grout between bricks
wallCtx.fillStyle = "#8d9ba9";
wallCtx.fillRect(0, 0, 256, 256);

// Draw rows of light gray school bricks
for (let row = 0; row < 8; row++) {
    for (let col = -1; col < 8; col++) {
        const offset = (row % 2) * 20;

        wallCtx.fillStyle =
            (row + col) % 2 === 0 ? "#dce5ee" : "#c8d5e2";

        wallCtx.fillRect(
            col * 40 + offset + 2,
            row * 32 + 2,
            38,
            28
        );
    }
}

// Blue school hallway stripe
wallCtx.fillStyle = "#315b91";
wallCtx.fillRect(0, 180, 256, 16);

// Upload the texture to WebGL
const wallTexture = gl.createTexture();

gl.activeTexture(gl.TEXTURE0);
gl.bindTexture(gl.TEXTURE_2D, wallTexture);

gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    wallCanvas
);

gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);





            let view = lookAt(
                vec3(0, 6, 10),
                vec3(0, 0, -3),
                vec3(0, 1, 0)
            );

window.cameraView = view;


            const projection = perspective(
                45,
                canvas.width / canvas.height,
                0.1,
                100
            );

            gl.uniformMatrix4fv(
                projectionLoc, false, flatten(projection)
            );

            




function drawCube(x, y, z, sx, sy, sz, color, rotationY = 0, textured = false, texture = bookTexture, textureFace = 3) {
    const model = mult(
    translate(x, y, z),
    mult(
        rotateY(rotationY),
        scalem(sx, sy, sz)
    )
);


    const modelView = mult(view, model);

    gl.uniformMatrix4fv(
        modelViewLoc, false, flatten(modelView)
    );

    gl.uniform4fv(colorLoc, color);
    
// Choose the correct texture for this object
if (textured) {
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
}


    // Correctly transform normals for scaled objects
    gl.uniformMatrix3fv(
        normalMatrixLoc,
        false,
        flatten(normalMatrix(model, true))
    );

    // Draw each face with its own surface normal
    
for (let i = 0; i < 6; i++) {
    gl.uniform3fv(normalLoc, faceNormals[i]);

    // Apply the cover texture only to the top face
    
gl.uniform1i(
    useTextureLoc,
    textured && i === textureFace ? 1 : 0
);


    gl.drawArrays(gl.TRIANGLES, i * 6, 6);
}
}


window.drawCube = drawCube;

// Dark patch on the floor under a falling obstacle; grows as it gets closer
function drawShadow(lane, y) {
    if (y < -0.25) return;
    const size = Math.max(0.35, 1 - y / 7);
    drawCube(
        lane * 2, -0.365, 0.75,
        0.95 * size, 0.02, 0.7 * size,
        vec4(0.30, 0.33, 0.45, 1)
    );
}

            let playerLane = 0;
            let textbookY = 3.5;
            
let textbookRotation = 0;

let notebookY = 6;
let notebookLane = Math.floor(Math.random() * 3) - 1;
let notebookRotation = 0;


            let cameraAngle = 0;

            
            let textbookLane = Math.floor(Math.random() * 3) - 1;
            let lives = 3;
            let gameOver = false;
            let gameStarted = false;
            let paused = false;

            
let score = 0;
let timeLeft = 60;
let lastFrameTime = performance.now();

 // Sound effects
let audioContext = null;

// Enable sound after the player interacts with the game
function enableSound() {
    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    if (!audioContext) {
        audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }
}

// Play a short sound when the student gets hit
function playHitSound() {
    if (!audioContext || audioContext.state !== "running") {
        return;
    }

    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();

    oscillator.type = "triangle";

    oscillator.frequency.setValueAtTime(360, now);
    oscillator.frequency.exponentialRampToValueAtTime(
        110, now + 0.22
    );

    volume.gain.setValueAtTime(0.12, now);
    volume.gain.exponentialRampToValueAtTime(
        0.001, now + 0.22
    );

    oscillator.connect(volume);
    volume.connect(audioContext.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.23);
}
// Background music
let musicInterval = null;
let musicStep = 0;

// Original arcade-style melody
const melody = [262, 330, 392, 330, 294, 349, 440, 349];

function playMusicNote() {
    if (!audioContext || audioContext.state !== "running") {
        return;
    }

    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(
        melody[musicStep % melody.length], now
    );

    // Keep background music quieter than collision sounds
    volume.gain.setValueAtTime(0.0001, now);
    volume.gain.exponentialRampToValueAtTime(
        0.025, now + 0.03
    );
    volume.gain.exponentialRampToValueAtTime(
        0.0001, now + 0.30
    );

    oscillator.connect(volume);
    volume.connect(audioContext.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.31);

    musicStep++;
}

function toggleMusic() {
    enableSound();

    const button = document.getElementById("music-button");

    if (musicInterval !== null) {
        // Turn music off
        clearInterval(musicInterval);
        musicInterval = null;
        button.textContent = "Music: Off";
    } else {
        // Turn music on
        if (!audioContext) return;

        musicStep = 0;
        playMusicNote();
        musicInterval = setInterval(playMusicNote, 400);
        button.textContent = "Music: On";
    }
}

document.getElementById("music-button")
    .addEventListener("click", toggleMusic);



// Update the information on the screen

function getLevel() {
    if (timeLeft > 40) return 1;
    if (timeLeft > 20) return 2;
    return 3;
}

const levelNames = [
    "",
    "First Period",
    "Pop Quiz",
    "Final Exam"
];


function updateStatus(message = "") {
    const level = getLevel();
    // Game over or win: show the end screen with the final score
    if ( message) {
        const parts = message.split("! ");
        showOverlay(parts[0] + "!", parts[1], "Play Again");
    }

    document.getElementById("game-status").textContent =
        message || (
            "Lives: " + lives +
            " | Score: " + score +
            " | Time: " + Math.ceil(timeLeft) + "s" +
            " | Level " + level + ": " + levelNames[level]
        );

}

// Restart 
function restartGame() {
    lives = 3;
    score = 0;
    timeLeft = 60;
    playerLane = 0;
    gameOver = false;
    gameStarted = true;
    hideOverlay();
    paused = false;
    lastFrameTime = performance.now();

    
resetTextbook();
resetNotebook();
updateStatus();

}

document.getElementById("restart-button")
    .addEventListener("click", restartGame);
    
// Show or hide the screen on top of the game (start, pause, game over)
function showOverlay(title, text, buttonLabel) {
    document.getElementById("overlay-title").textContent = title;
    document.getElementById("overlay-text").textContent = text;
    document.getElementById("overlay-button").textContent = buttonLabel;
    document.getElementById("overlay").style.display = "flex";
}

function hideOverlay() {
    document.getElementById("overlay").style.display = "none";
}

// The big button on the start screen starts the game
document.getElementById("overlay-button").addEventListener("click", function () {
    enableSound();
    restartGame();
});


// Move textbook back to the top in a random lane
            
function resetTextbook() {
    textbookY = 3.5;

    // Choose a different lane each time
    const availableLanes = [-1, 0, 1].filter(
        lane => lane !== textbookLane
    );

    // Randomly choose one of the other two lanes
    textbookLane = availableLanes[
        Math.floor(Math.random() * availableLanes.length)
    ];

    // Reset the textbook rotation
    textbookRotation = 0;
}
    
// Reset the yellow notebook in a random lane
function resetNotebook() {
    notebookY = 6;
    notebookLane = Math.floor(Math.random() * 3) - 1;
    notebookRotation = 0;
}





            
document.addEventListener("keydown", function(event) {
    
    enableSound();
    //P pauses or resumes the game
    if (event.key.toLowerCase() === "p" && gameStarted && !gameOver) {
        paused = !paused;
        if (paused) showOverlay("Paused", "Press P to keep playing.", "Restart");
        else hideOverlay();
        return;
    }
    if (paused) return;

    // A moves the player left
    if (event.key.toLowerCase() === "a" && playerLane > -1) {
        playerLane--;
        render();
    }

    // D moves the player right
    if (event.key.toLowerCase() === "d" && playerLane < 1) {
        playerLane++;
        render();
    }

    // Q rotates the camera left
    if (event.key.toLowerCase() === "q") {
        cameraAngle -= 0.15;
    }

    // E rotates the camera right
    if (event.key.toLowerCase() === "e") {
        cameraAngle += 0.15;
    }

    // Update the camera position
    view = lookAt(
        vec3(
            13 * Math.sin(cameraAngle),
            6,
            -3 + 13 * Math.cos(cameraAngle)
        ),
        vec3(0, 0, -3),
        vec3(0, 1, 0)
    );

});




            function render() {
                gl.clear(
                    gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT
                );

              
// Left hallway floor
drawCube(
    -2, -0.5, -2, 1.8, 0.25, 8,
    vec4(0.75, 0.80, 0.95, 1),
    0, true, floorTexture
);

// Middle hallway floor
drawCube(
    0, -0.5, -2, 1.8, 0.25, 8,
    vec4(0.90, 0.90, 0.95, 1),
    0, true, floorTexture
);

// Right hallway floor
drawCube(
    2, -0.5, -2, 1.8, 0.25, 8,
    vec4(0.75, 0.80, 0.95, 1),
    0, true, floorTexture
);
     //Drop Shadows where obstacle will land
     drawShadow(textbookLane, textbookY);
     drawShadow(notebookLane, notebookY);
                
    // Student character
    const studentX = playerLane * 2;

    // Legs - dark blue pants
    drawCube(
        studentX - 0.17, -0.12, 0.75,
        0.24, 0.44, 0.30,
        vec4(0.15, 0.25, 0.45, 1)
    );

    drawCube(
        studentX + 0.17, -0.12, 0.75,
        0.24, 0.44, 0.30,
        vec4(0.15, 0.25, 0.45, 1)
    );

    // Shoes
    drawCube(
        studentX - 0.17, -0.33, 0.85,
        0.30, 0.12, 0.42,
        vec4(0.12, 0.12, 0.16, 1)
    );

    drawCube(
        studentX + 0.17, -0.33, 0.85,
        0.30, 0.12, 0.42,
        vec4(0.12, 0.12, 0.16, 1)
    );

    // Backpack - purple
    drawCube(
        studentX, 0.37, 0.47,
        0.53, 0.60, 0.23,
        vec4(0.50, 0.30, 0.70, 1)
    );

    // Blue shirt
    drawCube(
        studentX, 0.36, 0.75,
        0.65, 0.65, 0.43,
        vec4(0.20, 0.55, 0.85, 1)
    );

    // Arms
    drawCube(
        studentX - 0.45, 0.35, 0.75,
        0.20, 0.52, 0.28,
        vec4(0.95, 0.75, 0.58, 1)
    );

    drawCube(
        studentX + 0.45, 0.35, 0.75,
        0.20, 0.52, 0.28,
        vec4(0.95, 0.75, 0.58, 1)
    );

    // Head
    drawCube(
        studentX, 0.89, 0.75,
        0.43, 0.43, 0.43,
        vec4(0.95, 0.75, 0.58, 1)
    );

    // Brown hair
    drawCube(
        studentX, 1.13, 0.75,
        0.47, 0.13, 0.47,
        vec4(0.30, 0.17, 0.10, 1)
    );

    // Eyes
    drawCube(
        studentX - 0.10, 0.93, 0.99,
        0.06, 0.06, 0.03,
        vec4(0.08, 0.08, 0.10, 1)
    );

    drawCube(
        studentX + 0.10, 0.93, 0.99,
        0.06, 0.06, 0.03,
        vec4(0.08, 0.08, 0.10, 1)
    );

                
           
                    // Falling textbook
                

drawCube(
    textbookLane * 2, textbookY, 0.75,
    0.95, 0.3, 0.7,
    vec4(0.85, 0.25, 0.35, 1),
    textbookRotation,
    true
    );
    
// Second obstacle: yellow school notebook
drawCube(
    notebookLane * 2, notebookY, 0.75,
    0.95, 0.18, 0.7,
    vec4(0.95, 0.78, 0.18, 1),
    notebookRotation

);





                
 // Left school hallway wall
drawCube(
    -3.1, 0.7, -2,
    0.3, 2.5, 8,
    vec4(0.55, 0.65, 0.85, 1),
    0, true, wallTexture, 1
);


 // School lockers along both hallway walls
for (let z = -5; z <= 1; z += 1.2) {

    // Left locker
    drawCube(
        -2.84, 0.48, z,
        0.18, 1.7, 0.95,
        vec4(0.25, 0.48, 0.70, 1)
    );

    // Right locker
    drawCube(
        2.84, 0.48, z,
        0.18, 1.7, 0.95,
        vec4(0.25, 0.48, 0.70, 1)
    );

    // Silver locker handles
    drawCube(
        -2.71, 0.3, z + 0.2,
        0.05, 0.2, 0.06,
        vec4(0.9, 0.9, 0.95, 1)
    );

    drawCube(
        2.71, 0.3, z + 0.2,
        0.05, 0.2, 0.06,
        vec4(0.9, 0.9, 0.95, 1)
    );
}

                
 // Right school hallway wall
drawCube(
    3.1, 0.7, -2,
    0.3, 2.5, 8,
    vec4(0.55, 0.65, 0.85, 1),
    0, true, wallTexture, 5
);

            }               
            
    

function animate(now) {
    const deltaTime = Math.min(
        (now - lastFrameTime) / 1000, 0.1
    );
    lastFrameTime = now;

    if (gameStarted &&!paused && !gameOver) {
        // Countdown timer
        timeLeft = Math.max(0, timeLeft - deltaTime);

        if (timeLeft <= 0) {
            gameOver = true;
            updateStatus("You Win! Final Score: " + score);
        } else {
            
// Increase difficulty every 20 seconds
const level = getLevel();
const speedMultiplier =
    level === 1 ? 1.0 :
    level === 2 ? 1.3 : 1.65;

// Move the textbook downward
textbookY -= 1.5 * speedMultiplier * deltaTime;

            
            textbookRotation += 90 * deltaTime;
            
// Move and rotate the yellow notebook

notebookY -= 1.7 * speedMultiplier * deltaTime;

notebookRotation += 70 * deltaTime;



            // Check for a collision
            if (
                textbookLane === playerLane &&
                textbookY <= 0.6 &&
                textbookY >= -0.25
            ) {
                lives--;
                playHitSound();

                if (lives <= 0) {
                    gameOver = true;
                    updateStatus("Game Over! Final Score: " + score);
                } else {
                    resetTextbook();
                }
            }

            // Award points for avoiding a textbook
            else if (textbookY < -0.25) {
                score += 10;
                resetTextbook();
            }
            
// Collision detection for the yellow notebook
if (
    !gameOver &&
    notebookLane === playerLane &&
    notebookY <= 0.6 &&
    notebookY >= -0.25
) {
    lives--;
    playHitSound();

    if (lives <= 0) {
        gameOver = true;
        updateStatus("Game Over! Final Score: " + score);
    } else {
        resetNotebook();
    }
}

// Award points for dodging the notebook
else if (!gameOver && notebookY < -0.25) {
    score += 10;
    resetNotebook();
}


            if (!gameOver) {
                updateStatus();
            }
        }
    }

    render();
    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);


        }
    