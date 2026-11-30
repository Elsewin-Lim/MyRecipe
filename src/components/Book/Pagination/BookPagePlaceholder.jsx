import React from 'react';

const BookPagePlaceholder = React.forwardRef(
  function BookPagePlaceholder(props, ref) {
    const { index = 0, className, style, ...rest } = props;

    return (
      <div
        {...rest}
        ref={ref}
        className={`Page book-page ${
          index % 2 === 0 ? 'page-left' : 'page-right'
        } ${className || ''}`.trim()}
        style={style}
      >
        <div className="book-page-scaler">
          <div
            className="book-page-content"
            style={{
              boxSizing: 'border-box',
              height: '100%',
              overflow: 'hidden',
              padding: 16,
            }}
          >
            <div className="book-content">Laying out the recipe book…</div>
          </div>
        </div>
      </div>
    );
  }
);

export default BookPagePlaceholder;
