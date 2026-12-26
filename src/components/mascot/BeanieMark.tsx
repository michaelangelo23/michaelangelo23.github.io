import { useRef } from 'react';
import { useArtPixel } from './useArtPixel';

/** Pixel-art bust from Beanie, face and jacket.svg on a native 16x16 grid. */
export function BeanieMark({ className = 'brand-mark' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useArtPixel(ref);
  return (
    <svg
      ref={ref}
      viewBox="0 0 256 256"
      shapeRendering="crispEdges"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M64 176H192V192H208V208H240V240H16V208H48V192H64V176Z" fill="#0F1520" />
      <path d="M64 192H192V208H208V224H224V240H32V224H48V208H64V192Z" fill="#3A3843" />
      <path d="M48 208H80V224H48V208ZM176 208H208V224H176V208Z" fill="#535662" />
      <path d="M32 96H224V176H208V192H192V208H176V224H80V208H64V192H48V176H32V96Z" fill="#0F1520" />
      <path d="M48 112H208V176H192V192H176V208H80V192H64V176H48V112Z" fill="#2A3A72" />
      <path d="M48 112H208V144H192V160H176V176H80V160H64V144H48V112Z" fill="#EBB88F" />
      <path d="M80 128H96V144H80V128ZM160 128H176V144H160V128Z" fill="#0F1520" />
      <path d="M112 160H144V176H112V160Z" fill="#BD625F" />
      <path d="M80 16H176V32H208V48H224V80H240V128H16V80H32V48H48V32H80V16Z" fill="#0F1520" />
      <path d="M80 32H176V48H208V80H48V48H80V32Z" fill="#7D818E" />
      <path d="M64 48H80V80H64V48ZM96 32H112V80H96V32ZM128 32H144V80H128V32ZM160 32H176V80H160V32ZM192 48H208V80H192V48Z" fill="#A3A7B2" />
      <path d="M32 80H224V112H32V80Z" fill="#535662" />
      <path d="M32 96H224V112H32V96Z" fill="#7D818E" />
      <path d="M96 192H160V208H96V192Z" fill="#FBF8F1" />
      <path d="M96 208H112V240H96V208ZM144 208H160V224H144V208Z" fill="#E4D6B7" />
    </svg>
  );
}
