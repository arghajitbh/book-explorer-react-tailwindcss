import BookCard from './BookCard.jsx';


function BookList({ books }) {

    let count = books.length;
    if (count === 0) {
        return (<div>No books available</div>);
    }

    return (
        <div className="book-list flex flex-col items-center justify-center w-md mx-auto px-4 py-8">
            <p className="m-4 p-4 text-sm text-gray-600">Total Books: {count}</p>
            {books.map((book, index) => (
                <BookCard key={index} book={book} />
            ))}
        </div>
    );
}

export default BookList;