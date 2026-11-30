import React from 'react';
import '../Book.css';
const FrontCover = React.forwardRef((props, ref) => {
  const {
    className: libraryClassName,
    style: libraryStyle,
    ...restOfProps
  } = props;
  return (
    <div
      {...restOfProps}
      ref={ref}
      className={`${libraryClassName || ''}`}
      style={{ ...libraryStyle }}
    >
      <video
        className="Cover"
        src={`${import.meta.env.BASE_URL}Cover.mp4`}
        poster={`${import.meta.env.BASE_URL}CoverPoster.webp`}
        preload="auto"
        autoPlay
        loop
        muted
        playsInline
      />
    </div>
  );
});

export default FrontCover;
