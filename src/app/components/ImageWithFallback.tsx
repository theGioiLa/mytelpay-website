import { useState, type ImgHTMLAttributes } from 'react';

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  fallback?: string;
};

export function ImageWithFallback({ fallback, ...props }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed || !props.src) {
    if (fallback) {
      return <img {...props} src={fallback} alt={props.alt || ''} />;
    }
    return null;
  }

  return (
    <img
      {...props}
      onError={(e) => {
        setFailed(true);
        props.onError?.(e);
      }}
      alt={props.alt || ''}
    />
  );
}
