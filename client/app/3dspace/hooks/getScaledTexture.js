import * as THREE from "three";


export function getScaledTexture(_texture, length, height, factor) {
    if (_texture === null) return null;
    const texture = _texture.clone();
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    const x = length / factor;
    const y = height / factor;
    texture.repeat.set(x, y);
    return texture;
}

export function clamp(texture) {
    var repeatX, repeatY;
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    if (texture.source.data.height > texture.source.data.width) {
        repeatX = texture.source.data.height / (texture.source.data.width);
        repeatY = 1;
        texture.repeat.set(repeatX, repeatY);
        texture.offset.x = (repeatX - 1) / 2 * -1;
    } else {
        repeatX = 1;
        repeatY = texture.source.data.width / (texture.source.data.height);
        texture.repeat.set(repeatX, repeatY);
        texture.offset.y = (repeatY - 1) / 2 * -1;
    }
}