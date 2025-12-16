const fs = require('fs');
const path = require('path');
const dbPath = path.join(__dirname, '../data/db.json');

const getItems = (req, res) => {
    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ message: 'Error reading database' });
        }
        res.json(JSON.parse(data));
    });
};

const createItem = (req, res) => {
    const newItem = req.body;
    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ message: 'Error reading database' });
        }
        const items = JSON.parse(data);
        items.push(newItem);
        fs.writeFile(dbPath, JSON.stringify(items, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ message: 'Error saving item' });
            }
            res.status(201).json(newItem);
        });
    });
};

const updateItem = (req, res) => {
    const { id } = req.params;
    const updatedItem = req.body;
    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ message: 'Error reading database' });
        }
        let items = JSON.parse(data);
        items = items.map(item => (item.id === id ? updatedItem : item));
        fs.writeFile(dbPath, JSON.stringify(items, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ message: 'Error updating item' });
            }
            res.json(updatedItem);
        });
    });
};

const deleteItem = (req, res) => {
    const { id } = req.params;
    fs.readFile(dbPath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ message: 'Error reading database' });
        }
        let items = JSON.parse(data);
        items = items.filter(item => item.id !== id);
        fs.writeFile(dbPath, JSON.stringify(items, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ message: 'Error deleting item' });
            }
            res.status(204).send();
        });
    });
};

module.exports = {
    getItems,
    createItem,
    updateItem,
    deleteItem
};