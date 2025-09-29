import React, { useState } from 'react';
import { Button, Card, Form, OverlayTrigger, Popover } from 'react-bootstrap';
import { FaEdit, FaTrash } from 'react-icons/fa';
import Swal from 'sweetalert2';
import CategoryModal from './Modal/CategoryAddEditModal';
import { toTitleCase } from '../../utils/LetterCase';
import CustomTable from '../Common/CustomTable';

function CategoryContainer() {
    const [categories, setCategories] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [currentCategory, setCurrentCategory] = useState({ name: '', description: '' });
    const [errors, setErrors] = useState({});
    const [editIndex, setEditIndex] = useState(null);

    // Pagination & search states
    const [search, setSearch] = useState("");
    const [entries, setEntries] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);

    const handleShow = () => {
        setErrors({});
        setShowModal(true);
    };

    const handleClose = () => {
        setShowModal(false);
        setCurrentCategory({ name: '', description: '' });
        setErrors({});
        setEditIndex(null);
    };

    const validate = () => {
        const newErrors = {};
        if (!currentCategory.name.trim()) newErrors.name = 'Please enter category name.';
        if (!currentCategory.description.trim()) newErrors.description = 'Please enter category description.';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = () => {
        if (!validate()) return;

        if (editIndex !== null) {
            const updated = [...categories];
            updated[editIndex] = currentCategory;
            setCategories(updated);
            Swal.fire('Updated!', 'Category updated successfully.', 'success');
        } else {
            setCategories([...categories, currentCategory]);
            Swal.fire('Added!', 'Category added successfully.', 'success');
        }
        handleClose();
    };

    const handleEdit = (index) => {
        setCurrentCategory(categories[index]);
        setEditIndex(index);
        setShowModal(true);
    };

    const handleDelete = (index) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "This category will be permanently deleted!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#6c757d',
            confirmButtonText: 'Yes, delete it!',
        }).then((result) => {
            if (result.isConfirmed) {
                const updated = [...categories];
                updated.splice(index, 1);
                setCategories(updated);
                Swal.fire('Deleted!', 'The category has been deleted.', 'success');
            }
        });
    };

    // Filter & paginate
    const filteredCategories = categories.filter(cat =>
        cat.name.toLowerCase().includes(search.toLowerCase()) ||
        cat.description.toLowerCase().includes(search.toLowerCase())
    );
    const totalPages = Math.ceil(filteredCategories.length / entries);
    const indexOfLast = currentPage * entries;
    const indexOfFirst = indexOfLast - entries;
    const currentCategories = filteredCategories.slice(indexOfFirst, indexOfLast);

    return (
        <div className="container-fluid mt-4">
            <Card className="p-3 shadow-sm">
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
                    {/* Entries per page */}
                    <Form.Select
                        value={entries}
                        onChange={(e) => {
                            setEntries(Number(e.target.value));
                            setCurrentPage(1);
                        }}
                        style={{ width: "100px" }}
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={50}>50</option>
                        <option value={100}>100</option>
                    </Form.Select>

                    {/* Search + Add Button */}
                    <div className="d-flex gap-2 align-items-center">
                        <Form.Control
                            type="search"
                            placeholder="Search category..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setCurrentPage(1);
                            }}
                            style={{ maxWidth: "250px" }}
                        />
                        <Button variant='outline-primary' onClick={handleShow}>Add</Button>
                    </div>
                </div>

                {/* Common Table */}
                <CustomTable
                    data={currentCategories}
                    headers={['Category Name', 'Description']}
                    indexOfFirst={indexOfFirst}
                    getRowData={(cat) => [
                        toTitleCase(cat.name),
                        <OverlayTrigger
                            placement="bottom"
                            overlay={
                                <Popover>
                                    <Popover.Header as="h3">Description</Popover.Header>
                                    <Popover.Body>
                                        <div dangerouslySetInnerHTML={{ __html: cat.description }} />
                                    </Popover.Body>
                                </Popover>
                            }
                        >
                            <span
                                style={{ cursor: 'pointer', color: 'black' }}
                                dangerouslySetInnerHTML={{
                                    __html:
                                        cat.description.length > 50
                                            ? cat.description.slice(0, 50) + '...'
                                            : cat.description,
                                }}
                            />
                        </OverlayTrigger>
                    ]}
                    renderActions={(cat) => {
                        const index = categories.indexOf(cat);
                        return (
                            <>
                                <Button
                                    variant="link"
                                    className="text-warning p-0 me-2"
                                    onClick={() => handleEdit(index)}
                                >
                                    <FaEdit />
                                </Button>
                                <Button
                                    variant="link"
                                    className="text-danger p-0"
                                    onClick={() => handleDelete(index)}
                                >
                                    <FaTrash />
                                </Button>
                            </>
                        );
                    }}
                />

                {/* Footer */}
                <div className="d-flex justify-content-between align-items-center mt-2">
                    <div className="text-muted">
                        Showing {filteredCategories.length === 0 ? 0 : indexOfFirst + 1} to{" "}
                        {Math.min(indexOfLast, filteredCategories.length)} of {filteredCategories.length} entries
                    </div>

                    {totalPages > 1 && (
                        <nav>
                            <ul className="pagination mb-0">
                                {[...Array(totalPages)].map((_, i) => (
                                    <li
                                        key={i}
                                        className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                                    >
                                        <button
                                            className="page-link"
                                            onClick={() => setCurrentPage(i + 1)}
                                        >
                                            {i + 1}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    )}
                </div>
            </Card>

            {/* Modal */}
            <CategoryModal
                show={showModal}
                handleClose={handleClose}
                handleSave={handleSave}
                currentCategory={currentCategory}
                setCurrentCategory={setCurrentCategory}
                errors={errors}
                editIndex={editIndex}
            />
        </div>
    );
}

export default CategoryContainer;
