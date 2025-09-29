import React, { useState } from 'react';
import { Button, Card, OverlayTrigger, Popover, Form } from 'react-bootstrap';
import { FaEdit, FaTrash } from 'react-icons/fa';
import Swal from 'sweetalert2';
import SubCategoryModal from './Modal/SubCategoryAddEditModal.js';
import CustomTable from '../Common/CustomTable'; // ← using your shared table

/**
 * @description SubCategoryContainer component for managing subcategories (local state only).
 * Matches the Category/State page UI: entries dropdown, search bar, Add button, table, and pagination.
 */
function SubCategoryContainer() {
    // You can swap this for real categories later
    const categoryOptions = ['Technology', 'Finance', 'Health'];

    const [subCategories, setSubCategories] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [currentSubCategory, setCurrentSubCategory] = useState({
        category: '',
        name: '',
        description: '',
    });
    const [errors, setErrors] = useState({});
    const [editIndex, setEditIndex] = useState(null);

    // UI controls
    const [search, setSearch] = useState('');
    const [entries, setEntries] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);

    /** Modal helpers */
    const handleShow = () => {
        setErrors({});
        setShowModal(true);
    };

    const handleClose = () => {
        setShowModal(false);
        setCurrentSubCategory({ category: '', name: '', description: '' });
        setErrors({});
        setEditIndex(null);
    };

    /** Validation */
    const validate = () => {
        const newErrors = {};
        if (!currentSubCategory.category) newErrors.category = 'Please select a category.';
        if (!currentSubCategory.name.trim()) newErrors.name = 'Please enter subcategory name.';
        if (!currentSubCategory.description.trim()) newErrors.description = 'Please enter subcategory description.';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    /** Save add/edit */
    const handleSave = () => {
        if (!validate()) return;

        if (editIndex !== null) {
            const updated = [...subCategories];
            updated[editIndex] = currentSubCategory;
            setSubCategories(updated);
            Swal.fire('Updated!', 'Subcategory updated successfully.', 'success');
        } else {
            setSubCategories([...subCategories, currentSubCategory]);
            Swal.fire('Added!', 'Subcategory added successfully.', 'success');
        }
        handleClose();
    };

    /** Edit row */
    const handleEdit = (row) => {
        const index = subCategories.indexOf(row);
        setCurrentSubCategory(row);
        setEditIndex(index);
        setShowModal(true);
    };

    /** Delete row */
    const handleDelete = (row) => {
        const index = subCategories.indexOf(row);
        Swal.fire({
            title: 'Are you sure?',
            text: 'This subcategory will be permanently deleted!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#6c757d',
            confirmButtonText: 'Yes, delete it!',
        }).then((result) => {
            if (result.isConfirmed) {
                const updated = [...subCategories];
                updated.splice(index, 1);
                setSubCategories(updated);
                Swal.fire('Deleted!', 'The subcategory has been deleted.', 'success');
                // keep current page valid if last item on page is removed
                const totalAfter = updated.length;
                const totalPagesAfter = Math.max(1, Math.ceil(totalAfter / entries));
                if (currentPage > totalPagesAfter) setCurrentPage(totalPagesAfter);
            }
        });
    };

    /** Filter + paginate (matches your Category/State UI) */
    const filtered = subCategories.filter((s) => {
        const q = search.toLowerCase();
        return (
            (s.category || '').toLowerCase().includes(q) ||
            (s.name || '').toLowerCase().includes(q) ||
            (s.description || '').toLowerCase().includes(q)
        );
    });

    const totalPages = Math.ceil(filtered.length / entries) || 1;
    const indexOfLast = currentPage * entries;
    const indexOfFirst = indexOfLast - entries;
    const currentRows = filtered.slice(indexOfFirst, indexOfLast);

    return (
        <div className="card p-4">
            {/* Top Controls (entries on the left, search + add on the right) */}
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
                <Form.Select
                    value={entries}
                    onChange={(e) => {
                        setEntries(Number(e.target.value));
                        setCurrentPage(1);
                    }}
                    style={{ width: '100px' }}
                >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                </Form.Select>

                <div className="d-flex gap-2 align-items-center">
                    <Form.Control
                        type="search"
                        placeholder="Search subcategory..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCurrentPage(1);
                        }}
                        style={{ maxWidth: '250px' }}
                    />
                    <Button variant='outline-primary' onClick={handleShow}>Add</Button>
                </div>
            </div>

            {/* Table */}
            <CustomTable
                data={currentRows}
                headers={['Category', 'SubCategory Name', 'Description']}
                indexOfFirst={indexOfFirst}
                getRowData={(sub) => [
                    sub.category,
                    sub.name,
                    <OverlayTrigger
                        placement="bottom"
                        overlay={
                            <Popover>
                                <Popover.Header as="h3">Description</Popover.Header>
                                <Popover.Body>
                                    <div dangerouslySetInnerHTML={{ __html: sub.description }} />
                                </Popover.Body>
                            </Popover>
                        }
                    >
                        <span
                            style={{ cursor: 'pointer' }}
                            dangerouslySetInnerHTML={{
                                __html:
                                    (sub.description || '').length > 50
                                        ? sub.description.slice(0, 50) + '...'
                                        : sub.description || '',
                            }}
                        />
                    </OverlayTrigger>,
                ]}
                renderActions={(row) => (
                    <>
                        <Button
                            variant="link"
                            className="text-warning p-0 me-2"
                            title="Edit"
                            onClick={() => handleEdit(row)}
                        >
                            <FaEdit />
                        </Button>
                        <Button
                            variant="link"
                            className="text-danger p-0"
                            title="Delete"
                            onClick={() => handleDelete(row)}
                        >
                            <FaTrash />
                        </Button>
                    </>
                )}
            />

            {/* Entries count + Pagination (same line) */}
            <div className="d-flex justify-content-between align-items-center mt-2">
                <div className="text-muted">
                    Showing {filtered.length === 0 ? 0 : indexOfFirst + 1} to{' '}
                    {Math.min(indexOfLast, filtered.length)} of {filtered.length} entries
                </div>

                {totalPages > 1 && (
                    <nav>
                        <ul className="pagination mb-0">
                            {[...Array(totalPages)].map((_, i) => (
                                <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                                    <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                                        {i + 1}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}
            </div>

            {/* Add/Edit Modal */}
            <SubCategoryModal
                show={showModal}
                handleClose={handleClose}
                handleSave={handleSave}
                currentSubCategory={currentSubCategory}
                setCurrentSubCategory={setCurrentSubCategory}
                categoryOptions={categoryOptions}
                errors={errors}
                editIndex={editIndex}
            />
        </div>
    );
}

export default SubCategoryContainer;
