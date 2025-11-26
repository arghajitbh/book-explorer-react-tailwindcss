
import react from 'react';


function SearchForm({ onSearch }) {

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const query = form.elements.search.value;
    onSearch(query);
  }

  return (
      <div className="form-container">
        <form className="search-form flex flex-col gap-4 m-4 p-4" onSubmit={handleSubmit}>
          <input type="text" className="border border-gray-300 rounded-md p-2 w-full" placeholder="Search for books..." name="search" />
          <div className="flex flex-row w-full items-center justify-center gap-4">
          <button className='bg-blue-500 text-white rounded-md py-2 px-4' type="submit">Search</button>
          <button className='bg-gray-300 text-gray-800 rounded-md py-2 px-4' type="reset">Clear</button>
          </div>
        </form>
      </div>
    );
  
}

export default SearchForm;