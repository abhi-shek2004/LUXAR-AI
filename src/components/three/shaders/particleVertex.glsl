// Particle System Vertex Shader — LUXAR AI
// GPU-instanced particles with physics simulation

uniform float uTime;
uniform float uSize;
uniform vec3 uMouse;

attribute float aScale;
attribute float aSpeed;
attribute float aPhase;
attribute vec3 aColor;

varying vec3 vColor;
varying float vAlpha;
varying float vDistance;

void main() {
  vColor = aColor;
  
  // Orbital motion with phase offset
  float angle = uTime * aSpeed + aPhase;
  vec3 pos = position;
  
  // Circular drift
  pos.x += sin(angle) * 0.3;
  pos.y += cos(angle * 0.7) * 0.2;
  pos.z += sin(angle * 0.5) * 0.3;
  
  // Breathing effect
  float breathe = sin(uTime * 0.5 + aPhase) * 0.1;
  pos *= 1.0 + breathe;
  
  // Mouse attraction
  vec3 mousePos = uMouse * 5.0;
  vec3 toMouse = mousePos - pos;
  float mouseDist = length(toMouse);
  float mouseForce = smoothstep(5.0, 0.0, mouseDist) * 0.3;
  pos += normalize(toMouse) * mouseForce;
  
  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  vDistance = -mvPosition.z;
  
  // Distance-based alpha fade
  vAlpha = smoothstep(50.0, 5.0, vDistance) * (0.3 + aScale * 0.7);
  
  // Size attenuation
  gl_PointSize = uSize * aScale * (200.0 / vDistance);
  gl_PointSize = clamp(gl_PointSize, 1.0, 20.0);
  
  gl_Position = projectionMatrix * mvPosition;
}
