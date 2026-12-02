/**
 * Performance-oriented image wrapper prepared for large editorial photography.
 * Supports responsive srcSet/sizes, explicit aspect ratios to prevent CLS,
 * and eager/high-priority loading for hero frames vs lazy loading elsewhere.
 */
export function OptimizedImage({
  src,
  srcSet,
  sizes,
  alt = '',
  width,
  height,
  aspectRatio,
  priority = false,
  objectFit = 'cover',
  className = '',
  imgClassName = '',
  ref,
  ...rest
}) {
  const containerStyle = aspectRatio ? { aspectRatio } : undefined;
  const fitClass = objectFit === 'contain' ? 'object-contain' : 'object-cover';

  return (
    <div
      className={`relative overflow-hidden bg-surface ${className}`.trim()}
      style={containerStyle}
    >
      <img
        ref={ref}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className={`h-full w-full ${fitClass} ${imgClassName}`.trim()}
        {...rest}
      />
    </div>
  );
}
