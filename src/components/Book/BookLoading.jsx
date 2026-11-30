import './Book.css';

function BookLoading() {
  return (
    <div className="book-loading" aria-hidden="true">
      <img
        className="book-loading__cover"
        src={`${import.meta.env.BASE_URL}CoverPoster.webp`}
        alt=""
      />
    </div>
  );
}

export default BookLoading;
