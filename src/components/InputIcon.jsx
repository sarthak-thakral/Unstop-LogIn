
export default function InputIcon({ src, alt = '', size = 18 }) {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      style={{ opacity: 0.9 }}
    />
  );
}
