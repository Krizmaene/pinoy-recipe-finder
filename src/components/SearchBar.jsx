import React from 'react';
import { Form, FormControl } from 'react-bootstrap';

const SearchBar = ({ search, setSearch }) => {
    return (
        <Form className="mb-4">
            <Form.Control type="text" placeholder="Search recipes..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </Form>
    );
};

export default SearchBar;