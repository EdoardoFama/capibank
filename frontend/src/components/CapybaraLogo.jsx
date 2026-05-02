/**
 * Mascote do CapiBank - uma capivara estilizada em SVG.
 *
 * Recebe via props o tamanho desejado (default 80px).
 * SVG inline e otimo para logos: nao precisa de imagem, escala perfeitamente.
 */
export default function CapybaraLogo({ size = 80 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="CapiBank logo"
    >
      {/* Corpo da capivara */}
      <ellipse cx="100" cy="130" rx="75" ry="50" fill="#8b6f47" />
      {/* Cabeca */}
      <ellipse cx="100" cy="80" rx="55" ry="45" fill="#a0826d" />
      {/* Focinho */}
      <ellipse cx="100" cy="95" rx="30" ry="20" fill="#c9a989" />
      {/* Orelha esquerda */}
      <ellipse cx="65" cy="50" rx="12" ry="10" fill="#6b5435" />
      {/* Orelha direita */}
      <ellipse cx="135" cy="50" rx="12" ry="10" fill="#6b5435" />
      {/* Olho esquerdo */}
      <circle cx="80" cy="75" r="5" fill="#2d1f10" />
      <circle cx="81" cy="74" r="1.5" fill="#fff" />
      {/* Olho direito */}
      <circle cx="120" cy="75" r="5" fill="#2d1f10" />
      <circle cx="121" cy="74" r="1.5" fill="#fff" />
      {/* Narinas */}
      <ellipse cx="93" cy="92" rx="2" ry="3" fill="#2d1f10" />
      <ellipse cx="107" cy="92" rx="2" ry="3" fill="#2d1f10" />
      {/* Boca - sorriso suave */}
      <path d="M 90 105 Q 100 110 110 105" stroke="#2d1f10" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
