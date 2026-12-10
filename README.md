# Dodge the Blocks

**CMPSC 457 – Computer Graphics | Group 9**

## Project Overview

Dodge the Blocks is a school-themed 3D survival game developed using JavaScript, WebGL, and GLSL shaders.

The player controls a student moving between three lanes in a school hallway while avoiding falling textbooks and notebooks. The goal is to survive for 60 seconds without losing all three lives.

## How to Run

**Play the game online:**

https://miakaranikas.github.io/Dodge-the-Blocks/

To run the game locally:

1. Download the repository using Code → Download ZIP.
2. Extract the ZIP file.
3. Keep the JavaScript and HTML files together.
4. Open `index.html` in Google Chrome.

The GitHub Pages version is the recommended way to play.

## Game Controls

| Control | Action |
|---|---|
| A | Move left |
| D | Move right |
| Q | Rotate camera left |
| E | Rotate camera right |
| Restart Game | Restart the game |
| Music: On/Off | Toggle background music |
| P | Pause or resume the game |


## Game Rules

- The player starts with 3 lives.
- Two obstacles fall: a red MATH textbook and a yellow notebook.
- Each successfully avoided obstacle earns 10 points.
- Colliding with an obstacle removes one life.
- The player wins by surviving for 60 seconds.
- The game ends if all three lives are lost.

## Difficulty Levels

The game includes three difficulty levels that automatically change every 20 seconds.

**Level 1 – First Period:** Obstacles fall at normal speed.

**Level 2 – Pop Quiz:** Obstacles fall faster.

**Level 3 – Final Exam:** Obstacles reach their highest speed.

The increasing difficulty makes the game more challenging as the player progresses.

## Required Computer Graphics Features

1. **3D Geometry:** Custom cube vertex data is used to construct the hallway, student, lockers, textbooks, and notebooks.
2. **Model-View Transformations:** Translation, rotation, and scaling control object positioning, movement, and size.
3. **Movable Camera:** `lookAt()` and `perspective()` create the camera view and projection. The player can rotate the camera using Q and E.
4. **User Interaction:** Keyboard controls allow movement and camera rotation. Buttons control restarting and music.
5. **Animation:** `requestAnimationFrame()` continuously updates and renders falling obstacles and other game elements.
6. **Lighting and Shading:** GLSL shaders use surface normals, ambient lighting, and diffuse lighting to shade 3D objects.

## Advanced Features

### Texture Mapping

WebGL texture mapping adds visual detail to the game.

Textures include:
- MATH textbook cover
- Tiled hallway floor
- Brick-style hallway walls

These textures are generated using JavaScript and applied to selected surfaces.

### Collision Detection

The game checks whether a falling obstacle is in the player's lane and whether it has reached the player's position.

When a collision occurs, the player loses a life and a collision sound plays.

## Additional Features

- Three-lane school hallway
- Student character made from multiple 3D objects
- Blue school lockers
- Two independently falling obstacles
- Randomized obstacle lanes
- Rotating obstacles
- Score counter
- Three-lives system
- 60-second timer
- Three difficulty levels
- Win and game-over messages
- Restart button
- Collision sound effect
- Optional background music
- Pause and resume functionality using the P key


## Technologies Used

- HTML and CSS
- JavaScript
- WebGL
- GLSL vertex and fragment shaders
- Web Audio API
- GitHub and GitHub Pages

## Project Structure

- `index.html` – Webpage layout and GLSL shader definitions
- `main.js` – Game logic, rendering setup, animation, and interaction
- `MV.js` – Matrix and vector operations
- `initShaders.js` – WebGL shader initialization
- `geometry.js` – Separate geometry function file created during code organization

## Team Members

**Mia Karanikas and Abemelek Badebo**

## Future Improvements

Future improvements could include additional school-supply obstacles, more detailed student animations, additional environments, and further separation of the JavaScript into modules.
