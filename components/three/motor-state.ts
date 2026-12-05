/**
 * Estado compartilhado entre o GSAP (que anima os valores com o scroll) e a
 * cena 3D (que lê os valores a cada quadro, com amortecimento).
 * Fica separado de motor-scene.ts para não puxar o Three.js para o bundle
 * inicial: a cena é carregada sob demanda.
 */
export type MotorState = {
  /** 0 = montado, 1 = totalmente desmontado */
  explode: number;
  /** Parte em destaque (contínuo): -1 nenhuma, 0 carcaça, 1 estator, 2 rotor, 3 rolamentos */
  focus: number;
  /** Giro "vitrine" do conjunto (0..1) */
  spin: number;
  /** Rotação do eixo (0..1) */
  run: number;
  /** Opacidade do campo girante (0..1) */
  field: number;
  /** Deslocamento do enquadramento em fração da tela (+x direita, +y acima) */
  shiftX: number;
  shiftY: number;
  /** Multiplicador da distância da câmera (>1 afasta) */
  zoom: number;
};

export const initialMotorState = (): MotorState => ({
  explode: 0,
  focus: -1,
  spin: 1,
  run: 1,
  field: 1,
  shiftX: 0,
  shiftY: 0,
  zoom: 1,
});
