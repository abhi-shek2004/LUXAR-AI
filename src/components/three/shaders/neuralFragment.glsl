// Neural Network Fragment Shader — LUXAR AI Intelligence Core
// HDR bloom simulation, energy flow visualization with neural glow

uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uOpacity;

varying vec3 vPosition;
varying vec3 vNormal;
varying float vDisplacement;
varying float vRandom;
varying vec2 vUv;

void main() {
  // Dynamic color mixing based on displacement and position
  float mixFactor1 = smoothstep(-0.5, 0.5, vDisplacement);
  float mixFactor2 = sin(vPosition.x * 2.0 + uTime * 0.5) * 0.5 + 0.5;
  
  vec3 color = mix(uColor1, uColor2, mixFactor1);
  color = mix(color, uColor3, mixFactor2 * 0.3);
  
  // Fresnel-like edge glow
  vec3 viewDir = normalize(cameraPosition - vPosition);
  float fresnel = pow(1.0 - abs(dot(viewDir, vNormal)), 3.0);
  color += fresnel * uColor2 * 0.5;
  
  // Pulsing energy
  float pulse = sin(uTime * 2.0 + vRandom * 6.28) * 0.5 + 0.5;
  color += pulse * uColor3 * 0.15;
  
  // Neural flow lines
  float flow = sin(vUv.x * 20.0 + uTime * 3.0) * sin(vUv.y * 20.0 - uTime * 2.0);
  flow = smoothstep(0.8, 1.0, flow);
  color += flow * uColor2 * 0.3;
  
  // Alpha with displacement-based intensity
  float alpha = uOpacity * (0.6 + vDisplacement * 0.4);
  alpha = clamp(alpha, 0.1, 1.0);
  
  gl_FragColor = vec4(color, alpha);
}
