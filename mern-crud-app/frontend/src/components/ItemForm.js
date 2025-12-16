import React, { useState } from 'react';

const ItemForm = ({ fetchItems }) => {
    const [item, setItem] = useState({ name: '', description: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setItem({ ...item, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await fetch('http://localhost:5000/api/items', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(item),
        });
        setItem({ name: '', description: '' });
        fetchItems();
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="name"
                value={item.name}
                onChange={handleChange}
                placeholder="Item Name"
                required
            />
            <input
                type="text"
                name="description"
                value={item.description}
                onChange={handleChange}
                placeholder="Item Description"
                required
            />
            <button type="submit">Add Item</button>
        </form>
    );
};

export default ItemForm;