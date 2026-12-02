/**
 * Reusable photographic frame component for editorial sequences.
 * Preserves each image's exact natural aspect ratio using explicit dimensions
 * and object-fit: contain, avoiding aggressive upscaling or cropping.
 */
export function FrameImage({
  src,
  alt,
  width,
  height,
  sizeVariant = 'large',
  priority = false,
  className = '',
  style,
  ref,
}) {
  return (
    <figure
      ref={ref}
      className={`frame-image-figure frame-image-figure--${sizeVariant} ${className}`.trim()}
      style={{
        aspectRatio: `${width} / ${height}`,
        ...style,
      }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="frame-image-img"
        draggable="false"
      />
    </figure>
  );
}
