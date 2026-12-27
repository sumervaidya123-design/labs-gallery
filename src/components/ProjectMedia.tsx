import { ProjectArt } from './ProjectArt';
import { useState } from 'react';

interface ProjectMediaProps {
  src: string;
  alt: string;
  className?: string;
  lazy?: boolean;
}

const VIDEO_EXT_RE = /\.(mp4|webm|mov|ogg)(\?.*)?$/i;

export function ProjectMedia({
  src,
  alt,
  className = 'card-photo',
  lazy = true,
}: ProjectMediaProps) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return <ProjectArt name={alt} />;
  }

  const isVideo = VIDEO_EXT_RE.test(src) || src.startsWith('data:video/');

  if (isVideo) {
    return (
      <video
        src={src}
        className={className}
        autoPlay
        loop
        muted
        playsInline
        onError={() => setErrored(true)}
        aria-label={alt}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      onError={() => setErrored(true)}
    />
  );
}
