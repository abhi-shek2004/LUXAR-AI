// Particle Fragment Shader — LUXAR AI
// Soft circular particles with glow and depth fade

varying vec3 vColor;
varying float vAlpha;
varying float vDistance;

void main() {
  // Circular particle shape
  vec2 center = gl_PointCoord - vec2(0.5);
  float dist = length(center);
  
  // Soft edge
  float alpha = 1.0 - smoothstep(0.3, 0.5, dist);
  
  // Inner glow
  float glow = exp(-dist * 4.0) * 0.5;
  
  // Final color with glow
  vec3 color = vColor + glow * vec3(0.3, 0.4, 0.8);
  
  // Apply alpha
  float finalAlpha = alpha * vAlpha;
  
  if (finalAlpha < 0.01) discard;
  
  gl_FragColor = vec4(color, finalAlpha);
}
