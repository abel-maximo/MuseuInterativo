/* Shader ceu-gradiente
   Gradiente vertical para a esfera invertida que representa o panorama
   360° da sala Lugar e práticas culturais (P08). Não usa imagem.
   Uso: material="shader: ceu-gradiente; corTopo: #...; corHorizonte: #...; side: back" */

AFRAME.registerShader('ceu-gradiente', {
  schema: {
    corTopo: { type: 'color', is: 'uniform', default: '#6d8aa3' },
    corHorizonte: { type: 'color', is: 'uniform', default: '#dfe3e4' },
    corBase: { type: 'color', is: 'uniform', default: '#9a9488' }
  },

  vertexShader: [
    'varying float vAltura;',
    'void main() {',
    '  vAltura = normalize(position).y;',
    '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
    '}'
  ].join('\n'),

  fragmentShader: [
    'uniform vec3 corTopo;',
    'uniform vec3 corHorizonte;',
    'uniform vec3 corBase;',
    'varying float vAltura;',
    'void main() {',
    '  vec3 cor = vAltura >= 0.0',
    '    ? mix(corHorizonte, corTopo, smoothstep(0.0, 0.65, vAltura))',
    '    : mix(corHorizonte, corBase, smoothstep(0.0, 0.15, -vAltura));',
    '  gl_FragColor = vec4(cor, 1.0);',
    '  #include <colorspace_fragment>',
    '}'
  ].join('\n')
});
