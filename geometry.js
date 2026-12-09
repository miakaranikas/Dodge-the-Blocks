function drawCube(x, y, z, sx, sy, sz, color, rotationY = 0, textured = false, texture = bookTexture, textureFace = 3) {
    const model = mult(
    translate(x, y, z),
    mult(
        rotateY(rotationY),
        scalem(sx, sy, sz)
    )
);


    
const modelView = mult(window.cameraView, model);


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