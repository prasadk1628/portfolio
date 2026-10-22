type IconProps = { size?: number }

const base = (size: number) => ({
  width: size, height: size, viewBox: '0 0 20 20', fill: 'none',
  stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const, 'aria-hidden': true, focusable: false,
})

export const DownloadIcon = ({ size = 18 }: IconProps) => (
  <svg {...base(size)}><path d="M10 3v10m0 0-4-4m4 4 4-4M4 16h12" /></svg>
)
export const MenuIcon = ({ size = 22 }: IconProps) => (
  <svg {...base(size)}><path d="M3 6h14M3 10h14M3 14h14" /></svg>
)
export const CloseIcon = ({ size = 22 }: IconProps) => (
  <svg {...base(size)}><path d="M5 5l10 10M15 5L5 15" /></svg>
)
export const ExternalIcon = ({ size = 14 }: IconProps) => (
  <svg {...base(size)}><path d="M7 4H4v12h12v-3M10 10l6-6m0 0h-4m4 0v4" /></svg>
)
