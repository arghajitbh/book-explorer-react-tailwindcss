import React from 'react';


function BookCard({ book }) {
    return (
        <div className="book-card border border-gray-300 rounded-md w-full text-left p-4 m-4 flex flex-col items-center">
            <h2 className="text-xl font-semibold w-full">Title: {book.title}</h2>
            <p className="text-gray-600 w-full">Authors:<br />
            {book.authors.map((author, index) => (
                    <span key={index}> - {author.name}</span>
                ))}
            </p>
            <p className="text-gray-600 text-sm w-full">First Publish Year: {book.first_publish_year}</p>
        </div>
    );
}

export default BookCard;