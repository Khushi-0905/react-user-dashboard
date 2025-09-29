import React from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

/**
 * @description SubCategoryModal component for adding or editing subcategories.
 * It includes form validation for subcategory name, description, and category selection.
 */
const SubCategoryModal = ({
    show,
    handleClose,
    handleSave,
    currentSubCategory,
    setCurrentSubCategory,
    categoryOptions,
    errors,
    editIndex
}) => {
    return (
        <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>
                    {editIndex !== null ? 'Edit SubCategory' : 'Add SubCategory'}
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form noValidate>
                    <Form.Group controlId="formCategory" className="mb-3">
                        <Form.Label>Select Category</Form.Label>
                        <Form.Select
                            value={currentSubCategory.category}
                            isInvalid={!!errors.category}
                            onChange={(e) =>
                                setCurrentSubCategory({
                                    ...currentSubCategory,
                                    category: e.target.value,
                                })
                            }
                        >
                            <option value="">-- Select Category --</option>
                            {categoryOptions.map((cat, i) => (
                                <option key={i} value={cat}>
                                    {cat}
                                </option>
                            ))}
                        </Form.Select>
                        <Form.Control.Feedback type="invalid">
                            {errors.category}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group controlId="formName" className="mb-3">
                        <Form.Label>SubCategory Name</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter name"
                            value={currentSubCategory.name}
                            isInvalid={!!errors.name}
                            onChange={(e) =>
                                setCurrentSubCategory({
                                    ...currentSubCategory,
                                    name: e.target.value,
                                })
                            }
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.name}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group controlId="formDescription" className="mb-3">
                        <Form.Label>Description</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter description"
                            value={currentSubCategory.description}
                            isInvalid={!!errors.description}
                            onChange={(e) =>
                                setCurrentSubCategory({
                                    ...currentSubCategory,
                                    description: e.target.value,
                                })
                            }
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.description}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                {/* Changed to outline variants */}
                <Button variant="outline-primary" onClick={handleSave}>
                    {editIndex !== null ? 'Update' : 'Add'}
                </Button>
                <Button variant="outline-secondary" onClick={handleClose}>
                    Cancel
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default SubCategoryModal;
