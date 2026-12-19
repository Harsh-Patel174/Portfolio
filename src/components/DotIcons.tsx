import type { SVGProps } from 'react'

type DotIconProps = SVGProps<SVGSVGElement> & {
  size?: number
}

/**
 * 16x16 dot-matrix icon system modeled on Nothing's 2px circular dot grid.
 */
export function DotChevronRight({ size = 16, className = '', ...props }: DotIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <circle cx="5.5" cy="3.5" r="1" />
      <circle cx="8" cy="5.75" r="1" />
      <circle cx="10.5" cy="8" r="1" />
      <circle cx="8" cy="10.25" r="1" />
      <circle cx="5.5" cy="12.5" r="1" />
    </svg>
  )
}

export function DotMenu({ size = 16, className = '', ...props }: DotIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      {[3, 6.33, 9.66, 13].map((x) => (
        <circle key={`t-${x}`} cx={x} cy="5.5" r="1" />
      ))}
      {[3, 6.33, 9.66, 13].map((x) => (
        <circle key={`b-${x}`} cx={x} cy="10.5" r="1" />
      ))}
    </svg>
  )
}

export function DotClose({ size = 16, className = '', ...props }: DotIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <circle cx="3.5" cy="3.5" r="1" />
      <circle cx="5.75" cy="5.75" r="1" />
      <circle cx="8" cy="8" r="1" />
      <circle cx="10.25" cy="10.25" r="1" />
      <circle cx="12.5" cy="12.5" r="1" />
      <circle cx="12.5" cy="3.5" r="1" />
      <circle cx="10.25" cy="5.75" r="1" />
      <circle cx="5.75" cy="10.25" r="1" />
      <circle cx="3.5" cy="12.5" r="1" />
    </svg>
  )
}

export function DotResumeIcon({ size = 16, className = '', ...props }: DotIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      {/* Minimalist dot-matrix document silhouette */}
      <circle cx="4" cy="2.5" r="1" />
      <circle cx="7" cy="2.5" r="1" />
      <circle cx="10" cy="2.5" r="1" />
      <circle cx="12" cy="4.5" r="1" />
      <circle cx="4" cy="5.5" r="1" />
      <circle cx="7" cy="5.5" r="1" />
      <circle cx="12" cy="7.5" r="1" />
      <circle cx="4" cy="8.5" r="1" />
      <circle cx="7" cy="8.5" r="1" />
      <circle cx="9.5" cy="8.5" r="1" />
      <circle cx="12" cy="10.5" r="1" />
      <circle cx="4" cy="11.5" r="1" />
      <circle cx="7" cy="11.5" r="1" />
      <circle cx="9.5" cy="11.5" r="1" />
      <circle cx="4" cy="13.5" r="1" />
      <circle cx="7" cy="13.5" r="1" />
      <circle cx="9.5" cy="13.5" r="1" />
      <circle cx="12" cy="13.5" r="1" />
    </svg>
  )
}

export function DotUserIcon({ size = 16, className = '', ...props }: DotIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      {/* Head */}
      <circle cx="8" cy="3" r="1" />
      <circle cx="6" cy="4.5" r="1" />
      <circle cx="10" cy="4.5" r="1" />
      <circle cx="8" cy="6.2" r="1" />
      {/* Shoulders */}
      <circle cx="4" cy="10.5" r="1" />
      <circle cx="6.5" cy="9.5" r="1" />
      <circle cx="9.5" cy="9.5" r="1" />
      <circle cx="12" cy="10.5" r="1" />
      <circle cx="3" cy="13" r="1" />
      <circle cx="13" cy="13" r="1" />
    </svg>
  )
}

export function DotPlayIcon({ size = 16, className = '', ...props }: DotIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <circle cx="5" cy="3.5" r="1" />
      <circle cx="5" cy="6.5" r="1" />
      <circle cx="5" cy="9.5" r="1" />
      <circle cx="5" cy="12.5" r="1" />
      <circle cx="7.7" cy="5" r="1" />
      <circle cx="7.7" cy="8" r="1" />
      <circle cx="7.7" cy="11" r="1" />
      <circle cx="10.4" cy="6.5" r="1" />
      <circle cx="10.4" cy="9.5" r="1" />
      <circle cx="13" cy="8" r="1" />
    </svg>
  )
}

export function DotPauseIcon({ size = 16, className = '', ...props }: DotIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      {[3.5, 6.5, 9.5, 12.5].map((y) => (
        <circle key={`l-${y}`} cx="5.5" cy={y} r="1" />
      ))}
      {[3.5, 6.5, 9.5, 12.5].map((y) => (
        <circle key={`r-${y}`} cx="10.5" cy={y} r="1" />
      ))}
    </svg>
  )
}

export function DotGridToggleIcon({ size = 16, className = '', ...props }: DotIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      {[3.5, 8, 12.5].map((x) =>
        [3.5, 8, 12.5].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1" />),
      )}
    </svg>
  )
}

export function DotExternalIcon({ size = 16, className = '', ...props }: DotIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <circle cx="6.5" cy="3.5" r="1" />
      <circle cx="9.5" cy="3.5" r="1" />
      <circle cx="12.5" cy="3.5" r="1" />
      <circle cx="12.5" cy="6.5" r="1" />
      <circle cx="12.5" cy="9.5" r="1" />
      <circle cx="10" cy="6" r="1" />
      <circle cx="7.5" cy="8.5" r="1" />
      <circle cx="5" cy="11" r="1" />
    </svg>
  )
}

export function DotVolumeOnIcon({ size = 16, className = '', ...props }: DotIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      {/* Speaker cone */}
      <circle cx="3" cy="6.5" r="1" />
      <circle cx="3" cy="9.5" r="1" />
      <circle cx="5.5" cy="5" r="1" />
      <circle cx="5.5" cy="8" r="1" />
      <circle cx="5.5" cy="11" r="1" />
      <circle cx="8" cy="3.5" r="1" />
      <circle cx="8" cy="6.5" r="1" />
      <circle cx="8" cy="9.5" r="1" />
      <circle cx="8" cy="12.5" r="1" />
      {/* Sound wave */}
      <circle cx="11" cy="6" r="1" />
      <circle cx="11" cy="10" r="1" />
      <circle cx="13" cy="4.5" r="1" />
      <circle cx="13.5" cy="8" r="1" />
      <circle cx="13" cy="11.5" r="1" />
    </svg>
  )
}

export function DotVolumeOffIcon({ size = 16, className = '', ...props }: DotIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      {/* Speaker cone */}
      <circle cx="3" cy="6.5" r="1" />
      <circle cx="3" cy="9.5" r="1" />
      <circle cx="5.5" cy="5" r="1" />
      <circle cx="5.5" cy="8" r="1" />
      <circle cx="5.5" cy="11" r="1" />
      <circle cx="8" cy="3.5" r="1" />
      <circle cx="8" cy="12.5" r="1" />
      {/* Mute X */}
      <circle cx="11" cy="6.5" r="1" />
      <circle cx="13.5" cy="6.5" r="1" />
      <circle cx="12.25" cy="8" r="1" />
      <circle cx="11" cy="9.5" r="1" />
      <circle cx="13.5" cy="9.5" r="1" />
    </svg>
  )
}
